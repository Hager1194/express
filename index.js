//1)
//eventloop:it allows to handle async operations without stopping the execution of other code
//when node js starts executing code it runs sync operations first
//If it finds an async operation,it allows that operation to run in the background and continues executing the next code
//when the async operation finish The event loop helps execute this callback when the call stack is ready

//2)
//Libuv:is a library written in c that uses to handle async operations
//it helps node js to perform tasks without blocking the main thread
//its role are:managing the event loop and providing a thread pool for some operations
//,handling file system operations,supporting async network operations

//3)
//node js use the event loop,Libuv and the operating system to handle async operations
//The process works:
//node js executes sync code on the call stack
//when it finds an async operation,it sends it to Libuv or os to be handled
//node js continues executing the next code without waiting when the operation finishes,when its callback becomes ready for execution
//The event loop helps execute the callback when the call stack is empty

//4)
//call stack:
//is the place where js executes functions,it follows LIFO principle(last in,first out)
//event queue:
//hold callbacks that are ready to be executed after async operations finish
//event loop:
//checks whether the call stack is empty and helps move ready callbacks for execution

//5)
//thread pool:
//managed by Libuv,These threads help node js to perform some operations without blocking the main thread
//by default the thread pool contains 4 threads and we can change its size by UV_THREADPOOL_SIZE=8 node app.js

//6)
//blocking code:
//means that node js waits for operation to finish before executing the next line of code
//stops the main thread until the operation finishes
//non blocking code:
//allows node js to continue executing other code while an async operation is running
//allows the main thread to continue executing other operations

