const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
});

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
});

test('verify an user that does not exist in userController', () => {
    let user = new User(2468, "Victoria", "victoria@generation.org");
    expect(userController.users).not.toContain(user);
});

test('remove an user that does not exist in userController', () => {
    let user = new User(3579, 'Camilo', 'camilo@generation.org');
    userController.remove(user);
    expect(userController.users).not.toContain(user);
});

test('find an user by email that does not exists', () => {
    let user = userController.findByEmail('victoriaeugenia@generation.org');
    expect(userController.users).not.toContain(user);
});

test('find an user by email that exists', () => {
    let user = userController.findByEmail('santiago@generation.org');
    expect(userController.users).toContain(user);
});

test('find an user by id that exists', () => {
    let user = userController.findById(1234);
    expect(userController.users).toContain(user);
});

test('find an user by id that does not exists', () => {
  let user = userController.findById(9876);
  expect(userController.users).not.toContain(user);
});
