


// let has  block scoped //

function act() {

  // declaration 

  let activity;

  //initialize 

  activity = "running";

  // print 

  console.log(" activity :-", activity);

  if (true) {
    console.log("activity :-", activity);
  }
}

act();  


// redeclaring is not possiable in let it will give error //

// we can redeclare but not in same scope , do redeclare the scop should be different //



