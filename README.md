# User Endpoints

1: GET /api/users/
Details: Retrieve the profile details of the currently authenticated user based on the JWT token.
Example Req: token
Example Res: {"user_id": 1, "username": "superSOC", "email": "zen@example.com","points": 100, "password": "${hash}", "currency": 351.4, "Pet-Equipped": 1, "Created_on": 2026-02-06 20:32:36, "last_log_on":2026-02-06 20:32:36}
Success Code: 200
Error Code(s):
401 Unauthorized: If no valid token is provided.
404 Not Found: If the user associated with the token does not exist.

2: GET /api/users/challengeCount
Details: Retrieve all wellness challenge completion records for the authenticated user.
Example Req: token
Example Res: [{"completion_id": 10, "details": "Finished 10km run", "description": "Run at least 5km", "created_on": "2023-11-01T10:00:00Z"}]
Success Code: 200
Error Code(s):
401 Unauthorized: If no valid token is provided.

3: PUT /api/users/
Details: Update the username of the currently authenticated user.
Example Req: {"username": "newUsername", "points":124}
Example Res: {"user_id": 1, "username": "newUsername", "points": 100}
Success Code: 200
Error Code(s):
401 Unauthorized: If no valid token is provided.
409 Conflict: If the provided username is already taken by another user.

4: DELETE /api/users/
Details: Permanently delete the account of the currently authenticated user.
Example Req: token
Example Res: {} Success Code: 204
Error Code(s):
401 Unauthorized: If no valid token is provided.
404 Not Found: If the user record cannot be found.

5: GET /api/users/All
Details: Retrieve a list of all registered users and their points (Public endpoint).
Example Req: {}
Example Res: [{"user_id": 1, "username": "superSOC", "points": 100}, {"user_id": 2, "username": "admin", "points": 500}]
Success Code: 200
Error Code(s): 500 Internal Server Error: If a database error occurs.

6: PUT /api/users/editRecord/{id}
Details: Update the details of a specific challenge completion record.
Example Req: {"details": "Updated: Finished 12km run"} Example Res: 
Success Code: 204
Error Code(s):
401 Unauthorized: If no valid token is provided.
404 Not Found: If the completion record ID does not exist.

7: GET /api/users/pets
Details: Retrieve a list of all pets owned by the authenticated user.
Example Req: token
Example Res: [{"id": 1, "name": "FireFox", "modifier": 1.2, "pet_id":2,"user_id":2}, {"id": 2, "name": "StoneGoat", "modifier": 1.0, "pet_id":3,"user_id":2}]
Success Code: 200
Error Code(s):
401 Unauthorized: If no valid token is provided.

8: GET /api/users/pets/pet-equipped
Details: Retrieve details of the pet currently equipped by the authenticated user.
Example Req: token
Example Res: {"id": 1, "name": "FireFox", "modifier": 1.2, "pet_id":2,"user_id":2} Success Code: 200
Error Code(s):
401 Unauthorized: If no valid token is provided.
404 Not Found: If the user does not have a pet equipped.

9: PUT /api/users/pets/{pet_id}
Details: Equip a specific pet from the user's collection by providing the pet's ID.
Example Req: token
Example Res: {"id": 1, "name": "FireFox", "modifier": 1.2, "pet_id":2,"user_id":2}
Success Code: 200
Error Code(s):
401 Unauthorized: If no valid token is provided.
404 Not Found: If the user does not own a pet with that ID.

10: PUT /api/users/pets/{pet_id}/details
Details: Update the name and modifier of a specific pet owned by the user.
Example Req: {"name": "Mega-FireFox", "modifier": 2.5} and token
Example Res: {"id": 1, "name": "FireFox", "modifier": 1.2, "pet_id":2,"user_id":2}
Success Code: 200
Error Code(s):
401 Unauthorized: If no valid token is provided.
404 Not Found: If the pet ID is invalid or not owned by the user.

# Shop Endpoints

11: GET /api/shops/
Details: Retrieve all available pets in the shop in a random order.
Example Req: None
Example Res: [{"id": 1, "name": "Dragon", "price": 500, "modifier": 1.5, "creator_id": 2},{"id": 2, "name": "Dragon", "price": 500, "modifier": 1.5, "creator_id": 3}]
Success Code: 200
Error Code(s):
500 Internal Server Error: Database error during retrieval.

12: POST /api/shops/
Details: Create a new pet in the shop. The authenticated user is assigned as the creator.
Example Req: token, {"name": "Phoenix", "price": 300, "modifier": 1.2}
Example Res: {"id": 5, "name": "Phoenix", "price": 300, "modifier": 1.2, "creator_id": 1}
Success Code: 200
Error Code(s):
400 Bad Request: Missing required data (name, modifier, or price).
401 Unauthorized: No valid token provided.
500 Internal Server Error: Database error during insertion.

13: GET /api/shops/created
Details: Retrieve all pets that were created by the currently authenticated user.
Example Req: token
Example Res: [{"id": 1, "name": "Dragon", "price": 500, "modifier": 1.5, "creator_id": 2},{"id": 2, "name": "Dragon", "price": 500, "modifier": 1.5, "creator_id": 2}]
Success Code: 200
Error Code(s):
401 Unauthorized: No valid token provided.
500 Internal Server Error: Database error.

14: PUT /api/shops/:pet_id 
Details: Update the name, price, and modifier of an existing pet by its ID.
Example Req: token, {"name": "Golden Dragon", "price": 600, "modifier": 1.8}
Example Res: {"id": 1, "name": "Golden Dragon", "price": 600, "modifier": 1.8, "creator_id": 2} 
Success Code: 200
Error Code(s):
401 Unauthorized: No valid token provided.
404 Not Found: Pet ID does not exist.
500 Internal Server Error: Database error during update.

15: DELETE /api/shops/:pet_id
Details: Delete a specific pet from the shop.
Verification ensures only the creator can delete it.
Example Req: token
Example Res: {} 
Success Code: 204
Error Code(s):
401 Unauthorized: No valid token provided.
404 Not Found: Pet not found or user is not the authorized creator.
500 Internal Server Error: Database error.

16: POST /api/shops/pets/:pet_id
Details: Purchase a pet from the shop. Deducts $ from the buyer, adds $ to the creator, and records ownership.
Example Req: token
Example Res: {"id": 10, "name": "Dragon", "pet_id": 1, "user_id": 1, "modifier": 1.5}
Success Code: 200
Error Code(s):
406 Not Acceptable: Buyer doesnt have enough money.  
409 Conflict: Buyer already owns the pet.
401 Unauthorized: No valid token provided.
404 Not Found: Pet, buyer, or creator not found.
500 Internal Server Error: Database transaction error.

# Ranks Endpoints

17: GET /api/ranks/points
Details: Retrieve the top 10 users ranked by their points in descending order.
Example Req: None
Example Res: [{"username": "user1", "value": 1000}, {"username": "user2", "value": 900}]
Success: 200
Error:
500 Internal Server Error: Database error during retrieval.

18: GET /api/ranks/wealth
Details: Retrieve the top 10 users ranked by their currency (wealth) in descending order.
Example Req: None
Example Res: [{"username": "user1", "value": 5000}, {"username": "user2", "value": 4500}]
Success: 200
Error: 500 Internal Server Error: Database error during retrieval.

19: GET /api/ranks/pets
Details: Retrieve the top 10 users ranked by the count of pets they own in descending order. Example Req: None
Example Res: [{"username": "user1", "user_id": 1, "value": 15}, {"username": "user2", "user_id": 2, "value": 12}]
Success: 200
Error:
500 Internal Server Error: Database error during retrieval.

# Challenge Endpoints

20: GET /api/challenges/
Details: Retrieve a list of all available wellness challenges in a random order.
Example Req: None
Example Res: [{"challenge_id": 1, "points": 100, "description": "Walk 10k steps", "creator_id": 2, created_on: 2026-02-06 20:32:36}, {"challenge_id": 2, "points": 100, "description": "Walk 10k steps", "creator_id": 3, created_on: 2026-02-06 20:32:36}]
Success Code: 200
Error Code(s): 500 Internal Server Error: Database error during retrieval.

21: GET /api/challenges/created
Details: Retrieve all challenges created by the currently authenticated user.
Example Req: token
Example Res: [{"challenge_id": 5, "points": 50, "description": "Drink 2L of water", "creator_id": 1, created_on: 2026-02-06 20:32:36},{"challenge_id": 1, "points": 100, "description": "Walk 10k steps", "creator_id": 1, created_on: 2026-02-06 20:32:36}]
Success Code: 200
Error Code(s): 
401 Unauthorized: No valid token provided.
500 Internal Server Error: Database error.

22: POST /api/challenges/
Details: Create a new wellness challenge. Requires a description and the base points awarded for completion.
Example Req: token, {"description": "Sleep 8 hours", "points": 150}
Example Res: {"challenge_id": 10, "description": "Sleep 8 hours", "points": 150, "creator_id": 1, created_on: 2026-02-06 20:32:36}
Success Code: 201
Error Code(s): 
400 Bad Request: Missing description or points in the request body.
401 Unauthorized: No valid token provided.
500 Internal Server Error: Database error during creation.

23: PUT /api/challenges/:id
Details: Update the description and points of an existing challenge. The system first verifies if the challenge exists.
Example Req: token, {"description": "Sleep 9 hours", "points": 200}
Example Res: {"challenge_id": 10, "description": "Sleep 9 hours", "points": 200, "creator_id": 1, created_on: 2026-02-06 20:32:36}
Success Code: 200
Error Code(s): 
400 Bad Request: Missing required data.
401 Unauthorized: No valid token provided.
404 Not Found: Challenge ID does not exist.
500 Internal Server Error: Database error.

24: DELETE /api/challenges/:id
Details: Delete a specific challenge and automatically remove all associated user completion records.
Example Req: token
Example Res: 
Success Code: 204
Error Code(s): 
401 Unauthorized: No valid token provided.
404 Not Found: Challenge not found.
500 Internal Server Error: Database error.

25: POST /api/challenges/:id
Details: Complete a challenge. This complex endpoint records the completion, checks the user's equipped pet to find its point modifier, calculates the final reward, and updates the user's total points.
Example Req: token, {"details": "Finished at 8:00 PM"}
Example Res: {"completion_id": 45, "challenge_id": 10, "user_id": 1, "details": "Finished at 8:00 PM", "created_on": "2023-10-27T..."}
Success Code: 201
Error Code(s): 
401 Unauthorized: No valid token provided.
404 Not Found: Challenge or User's equipped pet not found.
500 Internal Server Error: Database error during point calculation or record insertion.

26: GET /api/challenges/:id
Details: Retrieve all user completion records (user IDs and details) associated with a specific challenge.
Example Req: None
Example Res: [{"user_id": 1, "details": "Finished at 8:00 PM", "created_on": "2023-10-27T..."}, {"user_id": 3, "details": "Done!", "created_on": "2023-10-27T..."}]
Success Code: 200
Error Code(s): 
400 Bad Request: Missing challenge ID in parameters.
500 Internal Server Error: Database error.

# AUTH Endpoints

27: POST /api/login
Details: Logs in a user after checking whether password and username match a users in the database
Example Req: {username: username, password: password}
Example Res: { token: res.locals.token}
Success Code: 201
Error Code(s): 
401 Unauthorized: Wrong password.
404 Not Found: User not found.
500 Internal Server Error: Database error insertion.

28: POST /api/register
Details: Registers a user into the database after checking whether their password + username + email pass inspection
Example Req: {username: username, password: password, email: email@email.com}
Example Res: { message: "User ${data.username} created successfully.", token: res.locals.token}
Success Code: 201
Error Code(s): 
400 Bad Request: Missing required data
409 Conflict: Username or email already exists
500 Internal Server Error: Database error during insertion.

29: POST /api/jwt/generate
Details: genderates a token for a user
Example Req: {id: 1}
Example Res: {message: 'Token is generate', token: token}
Succes Code: 200
Error Code(s):
500 Internal Server Error: Database error during insertion.

30: POST /api/jwt/verify
Details: verify user's token
Example Req: req.headers.authorization
Example Res: {userId: 1, message: 'Token is verified'}
Succes Code: 200
Error Code(s): 
401 Unauthorized: No token provided / Invalid Token

31: POST /api/bcrypt/compare
Details: Compares decrypted hash and password to check for match 
Example Req: {password: password, hash: hash}
Example Res: {message: "Compare is successful"}
Succes Code: 200
Error Code(s):
401 Unauthorized: Wrong password
500 Internal Server Error: Database error during insertion.

32: POST /api/bcrypt/hash
Details: Encrypts password as sends the hashed password
Example Req: {password: 1234}
Example Res: {password: ${hash}, message: 'hash is succesful'}
Succes Code: 200
Error Code(s):
500 Internal Server Error: Database error during insertion.

--------------------------------------------

# loginUser.js and login.html

Used endpoints: 27
Function: allows user to log in to their account through the sites, stores users token in local storage as proof of authorization
Description: Form for the login

# registerUser.js and register.html

Used endpoints: 28
Function: allows user to register into the database so that they may continue using the site
Description: Form for the register

# challenges.js and challenges.html

Used endpoints: 20
get /api/challenges
get /api/users/challengeCount
post /api/challenges/:id
put /api/users/editRecord/:id
Function: Allows user to experience the challenge features by seeing all the challenges that can be done, all the challenges they've done already, editting the details of the completion record,
completing other challenges
Description:
Space for the completed challenge records at the top with a button to edit the details
Space for the all the challenges so that the user may interact with the challenges and see all the challenges. gain points and money from completing challenges

# creating.js and create.html

Used endpoints:
Get /api/challenges/created 
Get /api/shops/created
Put /api/challenges/:id
Delete /api/challenges/:id
Put /api/shops/:id
Delete /api/shops/:id
Post /api/challenges
Post /api/shops
Function: Allows user to interact with the CRUD functions for challenges and shop items like deleting. Prevents user from prematurely sending empty data fields as error handling
Description:
Similar to challenges.html but for created challenges and pets with functions to post and delete entries from each space

# index.html

Function: For user to know what the website is about
Description: Info about the pages of the website

# leaderboard.js and leaderboard.html

Used endpoints:
get api/ranks/wealth
get api/ranks/points
get api/ranks/pets
Function: allows users to see which users are the top of something
Description: leaderboards of users 

# profile.js and profile.html

Used endpoints:
get /api/users
get /api/users/pets
get /api/users/pets/pet-equipped
put /api/users/pets/:id
put /api/users/pets/:id/details
delete /api/users/
Function: allows logged in user to see their account details, stats, the details of their pets and which pet is equipped, edit pets name and pet equipped
Description: Space for account details, stats, pet-equipped, pet inv, option to delete user, customise pet and change pet equipped

# shop.js and shop.html

Used endpoints:
get /api/shops
post /api/shops/pets/:id
Function: allows user to buy pets on sale to level up their productivity but prevents them when they already have it or dont have any money
Description:
Spaces of cards carrying the details of the item on sale with the option to buy if wanted