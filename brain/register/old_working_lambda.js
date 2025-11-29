const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');
// const bcrypt = require('bcrypt');

exports.handler = async (event, context) => {
  const { firstName, lastName, email, dateOfBirth, gender, favoriteColor, phoneNumber, password } = event;

  // Generate a UUID for the user
  const uuid = uuidv4();

  // Create an instance of the AWS SDK DynamoDB DocumentClient
  const dynamodb = new AWS.DynamoDB.DocumentClient();

  try {
    // Generate a salt and hash the password
    // const salt = await bcrypt.genSalt(10);
    // const hashedPassword = await bcrypt.hash(password, salt);

    // Insert the user into DynamoDB
    const params = {
      TableName: 'TSHUsers', // Replace with your DynamoDB table name
      Item: {
        uuid,
        firstName,
        lastName,
        email,
        dateOfBirth,
        gender,
        favoriteColor,
        phoneNumber,
        password: password,
      },
    };

    await dynamodb.put(params).promise();
    console.log('User registered:', email);

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Registration successful' }),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Error registering user' }),
    };
  }
};
