src
  modules
   product
     product.controller.ts
     product.model.ts
     product.repository.ts
     product.schema.ts :validation
     prodduct.service.ts
      
  app.js
  server.js
package.json
tsconfig.json
.env

npm install express dotenv
npm install -D typescript @types/node @types/express ts-node-dev nodemon

npm i tsx -D
npm i pino 
npm i pino-http
npm i -D pinno-pretty

Validations
- client validation
- server validation
- db validation

npm i mongodb mongoose
npm i uuid

security 
--helmet 
--input version 
--rate limitng : public apis security :1000 requests per 15 minutes from one ip address
npm i express-rate-limit
-authentication :PRIVATE APIS

uploads:npm install multer/npm install formidable 
npm install multer

route:function(request,response)

client=> request=>server=>response=>client

use:middleware