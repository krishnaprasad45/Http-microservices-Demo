<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  
</head>
<body>

<h1>🧩 HTTP Microservices Communication with NestJS</h1>

<p>
A simple mini project to <strong>understand how two microservices communicate using HTTP</strong> in a real-world way, built with <strong>NestJS</strong>.
</p>

<p>
This project is intentionally kept <strong>small and clear</strong>, so the focus stays on <strong>communication</strong>, not complexity.
</p>

<hr />

<h2>📌 Project Overview</h2>

<p>This project contains <strong>two independent microservices</strong>:</p>

<ul>
  <li><strong>User Service</strong> – creates users</li>
  <li><strong>Notification Service</strong> – sends notifications</li>
</ul>

<p>
When a user is created, the <strong>User Service calls the Notification Service using HTTP</strong>.
</p>

<pre>
Client → User Service → Notification Service
</pre>

<hr />

<h2>🎯 Intention of This Project</h2>

<p>The main goal of this project is to:</p>

<ul>
  <li>Understand <strong>microservice-to-microservice communication</strong></li>
  <li>Learn <strong>HTTP-based communication</strong> in NestJS</li>
  <li>See how one service <strong>depends on another service</strong></li>
  <li>Prepare a strong foundation before moving to <strong>gRPC</strong></li>
</ul>

<p>This project avoids:</p>

<ul>
  <li>Databases</li>
  <li>Authentication</li>
  <li>Complex business logic</li>
</ul>

<p>
So you can focus <strong>only on communication</strong>.
</p>

<hr />

<h2>🧠 What Is HTTP?</h2>

<p>
<strong>HTTP (Hypertext Transfer Protocol)</strong> is a request–response protocol.
</p>

<p>In simple terms:</p>

<ul>
  <li>One service <strong>sends a request</strong></li>
  <li>Another service <strong>processes it and sends a response</strong></li>
</ul>

<p>Example:</p>

<pre>
POST /notify → Notification Service
</pre>

<hr />

<h2>🔁 How HTTP Communication Works Between Microservices</h2>

<ol>
  <li>Client sends request to <strong>User Service</strong></li>
  <li>User Service processes the request</li>
  <li>User Service sends an HTTP request to <strong>Notification Service</strong></li>
  <li>Notification Service responds</li>
  <li>User Service returns final response to client</li>
</ol>

<pre>
Client
  |
  | POST /users
  v
User Service (port 3001)
  |
  | POST /notify
  v
Notification Service (port 3000)
</pre>

<hr />

<h2>🧱 Services & Ports</h2>

<table border="1" cellpadding="8" cellspacing="0">
  <tr>
    <th>Service</th>
    <th>Port</th>
    <th>Responsibility</th>
  </tr>
  <tr>
    <td>User Service</td>
    <td>3001</td>
    <td>Create users</td>
  </tr>
  <tr>
    <td>Notification Service</td>
    <td>3000</td>
    <td>Send notifications</td>
  </tr>
</table>

<p>
Each service:
</p>

<ul>
  <li>Runs independently</li>
  <li>Has its own port</li>
  <li>Can be deployed separately</li>
</ul>

<hr />

<h2>📍 How Routes Work in This Project</h2>

<h3>Notification Service</h3>

<pre>
@Controller('notify')
@Post()
</pre>

<p>Creates this endpoint:</p>

<pre>
POST http://localhost:3000/notify
</pre>

<h3>User Service</h3>

<pre>
@Controller('users')
@Post()
</pre>

<p>Creates this endpoint:</p>

<pre>
POST http://localhost:3001/users
</pre>

<hr />

<h2>🔗 Role of Axios</h2>

<p>
<strong>Axios</strong> is used by the User Service to call the Notification Service.
</p>

<h3>Why Axios?</h3>

<ul>
  <li>Promise-based</li>
  <li>Simple syntax</li>
  <li>Widely used in industry</li>
  <li>No RxJS complexity</li>
</ul>

<p>Example:</p>

<pre>
await axios.post('http://localhost:3000/notify', {
  email: user.email,
  message: 'Welcome to our app',
});
</pre>

<p>
Axios handles:
</p>

<ul>
  <li>HTTP request</li>
  <li>JSON body</li>
  <li>Response parsing</li>
</ul>

<hr />

<h2>🔄 Why Service-to-Service Communication Matters</h2>

<ul>
  <li>Services should not share databases</li>
  <li>Services talk <strong>only via APIs</strong></li>
  <li>Each service can scale independently</li>
</ul>

<p>
This project follows that exact idea.
</p>

<hr />

<h2>⚖️ HTTP vs gRPC (High-Level Comparison)</h2>

<table border="1" cellpadding="8" cellspacing="0">
  <tr>
    <th>Feature</th>
    <th>HTTP (REST)</th>
    <th>gRPC</th>
  </tr>
  <tr>
    <td>Protocol</td>
    <td>HTTP/1.1 or HTTP/2</td>
    <td>HTTP/2</td>
  </tr>
  <tr>
    <td>Data format</td>
    <td>JSON</td>
    <td>Protobuf (binary)</td>
  </tr>
  <tr>
    <td>Speed</td>
    <td>Slower</td>
    <td>Faster</td>
  </tr>
  <tr>
    <td>Readability</td>
    <td>Human readable</td>
    <td>Not human readable</td>
  </tr>
  <tr>
    <td>Tooling</td>
    <td>Easy (Postman, curl)</td>
    <td>Needs proto tools</td>
  </tr>
  <tr>
    <td>Browser support</td>
    <td>Native</td>
    <td>Limited</td>
  </tr>
</table>

<hr />

<h2>✅ Pros & Cons</h2>

<h3>HTTP (REST)</h3>

<p><strong>Pros</strong></p>
<ul>
  <li>Easy to understand</li>
  <li>Easy to debug</li>
  <li>Works with browsers</li>
  <li>Great for public APIs</li>
</ul>

<p><strong>Cons</strong></p>
<ul>
  <li>Bigger payloads (JSON)</li>
  <li>Slower than gRPC</li>
  <li>Weak contract enforcement</li>
</ul>

<h3>gRPC</h3>

<p><strong>Pros</strong></p>
<ul>
  <li>Very fast</li>
  <li>Strongly typed contracts</li>
  <li>Smaller payloads</li>
  <li>Ideal for internal microservices</li>
</ul>

<p><strong>Cons</strong></p>
<ul>
  <li>Harder to debug</li>
  <li>Needs .proto files</li>
  <li>Not browser-friendly</li>
</ul>

<hr />

<h2>🚀 Why This Project Uses HTTP First</h2>

<p>
Learning path matters.
</p>

<p>
This project starts with <strong>HTTP</strong> because:
</p>

<ul>
  <li>It’s easier to visualize</li>
  <li>Debugging is simple</li>
  <li>Concepts are clear</li>
</ul>

<p>
Once HTTP is understood, switching to <strong>gRPC becomes easy</strong>.
</p>

<hr />

<!-- ===================== POSTMAN TESTING SECTION ===================== -->

<hr />

<h2>🧪 How to Test This Project Using Postman</h2>

<p>
Postman is used to test the HTTP communication between the microservices.
In this project, Postman acts as the <strong>client</strong>.
</p>

<hr />

<h3>✅ Step 1: Start Both Services</h3>

<p>Make sure both services are running:</p>

<ul>
  <li><strong>Notification Service</strong> → <code>http://localhost:3000</code></li>
  <li><strong>User Service</strong> → <code>http://localhost:3001</code></li>
</ul>

<p>
The <strong>Notification Service must be running first</strong>,
because the User Service depends on it.
</p>

<hr />

<h3>✅ Step 2: Open Postman</h3>

<ul>
  <li>Open <strong>Postman</strong></li>
  <li>Click <strong>New</strong></li>
  <li>Select <strong>HTTP Request</strong></li>
</ul>

<hr />

<h3>✅ Step 3: Configure the Request</h3>

<p><strong>Request Method:</strong></p>
<pre>POST</pre>

<p><strong>Request URL:</strong></p>
<pre>http://localhost:3001/users</pre>

<hr />

<h3>✅ Step 4: Add Headers</h3>

<p>Go to the <strong>Headers</strong> tab and add:</p>

<table border="1" cellpadding="8" cellspacing="0">
  <tr>
    <th>Key</th>
    <th>Value</th>
  </tr>
  <tr>
    <td>Content-Type</td>
    <td>application/json</td>
  </tr>
</table>

<p>
(Postman may auto-generate this header when JSON is selected.)
</p>

<hr />

<h3>✅ Step 5: Add Request Body</h3>

<ul>
  <li>Go to the <strong>Body</strong> tab</li>
  <li>Select <strong>raw</strong></li>
  <li>Choose <strong>JSON</strong> from the dropdown</li>
</ul>

<p>Paste the following JSON:</p>

<pre>
{
  "name": "Krishna",
  "email": "krishna@test.com"
}
</pre>

<hr />

<h3>✅ Step 6: Send the Request</h3>

<ul>
  <li>Click the <strong>Send</strong> button</li>
</ul>

<p><strong>Expected Response:</strong></p>

<pre>
{
  "message": "User created successfully"
}
</pre>

<hr />

<h3>🖥️ What Happens Internally</h3>

<p>
After clicking <strong>Send</strong>, the following happens:
</p>

<ol>
  <li>Postman sends request to <strong>User Service</strong></li>
  <li>User Service creates the user</li>
  <li>User Service sends HTTP request to <strong>Notification Service</strong></li>
  <li>Notification Service logs the notification</li>
  <li>User Service returns response to Postman</li>
</ol>

<hr />

<h3>🖨️ Console Logs You Should See</h3>

<p><strong>User Service Console:</strong></p>

<pre>
User created: { name: 'Krishna', email: 'krishna@test.com' }
</pre>

<p><strong>Notification Service Console:</strong></p>

<pre>
Notification received: {
  email: 'krishna@test.com',
  message: 'Welcome to our app'
}
</pre>

<hr />

<h3>⚠️ Common Issues</h3>

<ul>
  <li>If you get a connection error, ensure both services are running</li>
  <li>Check ports: <code>3001</code> for User Service, <code>3000</code> for Notification Service</li>
  <li>Ensure <code>Content-Type</code> is set to <code>application/json</code></li>
</ul>

<p>
If everything is correct, HTTP microservice communication is working successfully 🎉
</p>

<!-- ===================== END POSTMAN TESTING SECTION ===================== -->


<hr />

<h2>🧠 Key Takeaway</h2>

<p>
<strong>Microservices are not about frameworks.<br />
They are about communication.</strong>
</p>

<hr />

<h2>📎 Tech Stack</h2>

<ul>
  <li>Node.js</li>
  <li>NestJS</li>
  <li>HTTP (REST)</li>
  <li>Axios</li>
</ul>

<hr />

<h2>🙌 Author</h2>

<p>
Built for learning, clarity, and real-world understanding.
</p>

</body>
</html>

