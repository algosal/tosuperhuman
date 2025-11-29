import boto3
import base64
import json

dynamodb = boto3.resource('dynamodb')

def lambda_handler(event, context):
    email = event['email']
    screen_name = event['screen-name']
    favorite_color = event['favoriteColor']
    about_me = event['aboutme']
    location = event['location']
    website = event['website']
    picture_url =""
    profile_visibility = event['profile-visibility']
    
    if int(len(event['picture-url']))>0 :
        picture_url = event['picture-url']
    else:
        picture_data = base64.b64decode(event['picture-data'])
        picture_name = event['picture-name']
        # Save the picture to S3 bucket
        picture_url = save_picture_to_s3(picture_data, email, picture_name)

    # Update the item in DynamoDB
    update_dynamodb_item(email, screen_name, favorite_color, picture_url, about_me, location, website, profile_visibility)

    return {
        'statusCode': 200,
        'body': 'User profile updated successfully'
    }


def save_picture_to_s3(picture_data, email, picture_name):
    s3 = boto3.client('s3')
    bucket_name = 'tshuserprofiles'
    picture_filename = f"pictures/{email}/{picture_name}"

    # s3.put_object(Body=picture_data, Bucket=bucket_name, Key=picture_filename)
     # Set the appropriate MIME type for your object
    s3.put_object(
        Body=picture_data,
        Bucket=bucket_name, 
        Key=picture_filename, 
        ContentType='image/jpeg'
        ) 

    picture_url = f"https://{bucket_name}.s3.amazonaws.com/{picture_filename}"

    return picture_url


def update_dynamodb_item(email, screen_name, favorite_color, picture_url, about_me, location, website, profile_visibility):
    table = dynamodb.Table('TSHUsers')

    # Query for the item based on the email
    response = table.query(
        IndexName='email-index',
        KeyConditionExpression='email = :email',
        ExpressionAttributeValues={':email': email}
    )

    # Update the item if found
    if 'Items' in response and len(response['Items']) > 0:
        item = response['Items'][0]
        item['screen-name'] = screen_name
        item['favoriteColor'] = favorite_color
        item['picture_url'] = picture_url
        item['aboutme'] = about_me
        item['location'] = location
        item['website'] = website
        item['profile-visibility'] = profile_visibility

        # Update the item in DynamoDB
        table.put_item(Item=item)

    return response
