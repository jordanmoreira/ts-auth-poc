import * as userModel from './models/user.js';

async function main() {
  try {
    // const user = await userModel.addUser('test', 'test@example.com', 'secret');

    const users = await userModel.getAllUsers();
    console.log('All users:', users);
  } catch (err) {
    console.error(err);
  }
}

main();