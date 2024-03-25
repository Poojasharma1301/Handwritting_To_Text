import AWS from 'aws-sdk';

AWS.config.update({
  accessKeyId: "keyid",
  secretAccessKey: "accesskey",
  region: "us-east-1",
});

const textract = new AWS.Textract();
export default textract