$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used.
    
    // Called function to update the name, happiness, and weight of our pet in our HTML
    checkAndUpdatePetInfoInHtml();

    // console log: %c custom styled welcome message when the page loads
    console.log(
      '%c' + pet_info.name + ' has entered the lab!',
      'background: #174b37; color: #ffffff; font-size: 14px; font-weight: bold; padding: 4px 10px; border-radius: 3px;'
    );
    // console log: end


    console.info('Game started. Pet loaded: ' + pet_info.name + ' (weight ' + pet_info.weight + ', happiness ' + pet_info.happiness + ', intelligence ' + pet_info.intelligence + ')');
  
    // When each button is clicked, it will "call" function for that button (functions are below)
    $('.treat-button').click(clickedTreatButton);
    $('.play-button').click(clickedPlayButton);
    $('.exercise-button').click(clickedExerciseButton);
    $('.train-button').click(clickedTrainButton);
    // browser log click handlers for the demo buttons
    $('.error404-button').click(trigger404Error);
    $('.typeerror-button').click(triggerTypeError);
    $('.violation-button').click(triggerViolation);
     $('.filter-button').click(triggerFilterDemo);
    // $('.intelligence-button').click(clickedIntelligenceButton); 
  })
  
    // Add a variable "pet_info" equal to a object with the name (string), weight (number), and happiness (number) of your pet
    var pet_info = {name:"Megatron", weight:"15", happiness:"1", intelligence:"10"};
    //robots in disgise, im making the minimum happiness 1 happiness cannot be 0.

    var action_log = []; // This is an array that will hold the log of actions taken with the pet. It starts empty.
  
    function clickedTreatButton() {
      // Increase pet happiness. Here i will try to implement if/else statements to make this work same with weight.
      if (clickedTreatButton) {
        pet_info.happiness = parseInt(pet_info.happiness) + 1;
        pet_info.weight = parseInt(pet_info.weight) + 1;
      }
      // Here i will add conditionals to make sure we cant make him too overweight itll max at 30.
      if (parseInt(pet_info.weight) > 30) {
        pet_info.weight = 30;
      }
      // message for the pet's comment after giving treat will show as a notification in the HTML page instead of the console.
      showPetMessage("Energon treat? Delicious! Decepticons, eat this NOW!");
      checkAndUpdatePetInfoInHtml();
      logPetAction("Treat given to " + pet_info.name);
    }
    
    function clickedPlayButton() {
      // Increase pet happiness
      if (clickedPlayButton) {
        pet_info.happiness = parseInt(pet_info.happiness) + 1;
        pet_info.weight = parseInt(pet_info.weight) - 1;
      }
      // Here i will add conditionals to make sure we cant make him too underweight itll min at 0.
      if (parseInt(pet_info.weight) < 0) {
        pet_info.weight = 0;
      }
      // adding show the pet's comment for this button
      showPetMessage("Why should I, the Megatron, play... Fine just this once.");
      // Decrease pet weight
      checkAndUpdatePetInfoInHtml();
      logPetAction("Playtime with " + pet_info.name);
    }
    
    function clickedExerciseButton() {
      // Decrease pet happiness same with exsercise here
      if (clickedExerciseButton) {
        pet_info.happiness = parseInt(pet_info.happiness) - 1;
        pet_info.weight = parseInt(pet_info.weight) - 1;
      }
      // Here i will add conditionals to make sure we cant make him too underweight itll min at 5.
      if (parseInt(pet_info.weight) < 5) {
        pet_info.weight = 5;
      }
      // Decrease pet weight
      checkAndUpdatePetInfoInHtml();
      showPetMessage("HUSSHUSSHUSS");
      logPetAction("Exercise time with " + pet_info.name);
    }

    // added train button behavior: +1 happiness and +1 intelligence
    function clickedTrainButton() {
      pet_info.happiness = parseInt(pet_info.happiness) + 1;
      pet_info.intelligence = parseInt(pet_info.intelligence) + 1;
      checkAndUpdatePetInfoInHtml();
      showPetMessage("I will crush the Autobots with my new skills!");
      logPetAction("Training session with " + pet_info.name);
    }
  
     // added visual notification with a comment from the pet (no console.log or alert)
    function showPetMessage(message) {
      // jQuery method #1: .stop(clearQueue, jumpToEnd)
      // Stops any animation currently running on the message box. Without it, clicking
      // buttons quickly would stack up fade animations and the box would flicker or
      // vanish too early. The first "true" clears any animations waiting in the queue,
      // and the second "true" jumps the current animation to its end state, so the box
      // is in a clean, finished state before we show the new message.
      // Docs: https://api.jquery.com/stop/
      //
      // jQuery method #2: .fadeOut(duration)
      // Gradually fades the element's opacity to 0 over the given time in milliseconds
      // (here 800), then sets display:none so it is fully hidden.
      // Docs: https://api.jquery.com/fadeOut/
      //
      // Bonus: .delay(time) pauses the animation queue for 2000 ms so the message stays
      // readable before the fadeOut begins. Docs: https://api.jquery.com/delay/
      $('.pet-message').stop(true, true).text(message).show().delay(2000).fadeOut(800);
    }

    // broser log group
    // 404 Network Error: asks the server for files that do not exist.
    // The browser logs the red "Failed to load resource: ... 404 (Not Found)" message on its own.
    function trigger404Error() {
      // Missing image: an <img> that is never added to the page still makes the request.
      $('<img>').attr('src', 'images/missing-pet-image.png');
      // Missing API endpoint: fetch() does not throw on a 404, it just resolves,
      // so the browser's own 404 log is the only message.
      fetch('api/missing-endpoint.json');
      showPetMessage("I looked for a file that does not exist...");
    }

    // TypeError: pet_info has no "favoriteToy" key, so it is undefined.
    // It is deliberately not wrapped in try/catch, because the goal is to let the browser log it.
    function triggerTypeError() {
      var missingToy = pet_info.favoriteToy; // undefined
      var toyName = missingToy.name; // this line throws the TypeError
    }

    // Violation: a click handler that runs too long. This loop blocks the page for 500 ms,
    // and Chrome logs "[Violation] 'click' handler took 500ms" when a handler goes past about 150 ms.
    function triggerViolation() {
      var start = Date.now();
      while (Date.now() - start < 500) {
        // busy-wait on purpose to simulate a long-running event handler
      }
    }
    // end of browser logs

    //This is for part 4 with filtering the console logs, this is a demo for the user to see how to filter the console logs in the browser.
    function triggerFilterDemo() {
      // console.log() and console.info() both show under the "Info" level in Chrome
      console.log('[FILTER DEMO] user log: feed-001 ' + pet_info.name + ' ate a treat');
      console.info('[FILTER DEMO] user info: feed-002 ' + pet_info.name + ' ate another treat');

      // console.warn() shows under the "Warnings" level (yellow)
      console.warn('[FILTER DEMO] user warning: play-001 ' + pet_info.name + ' is getting tired');

      // console.error() shows under the "Errors" level (red)
      console.error('[FILTER DEMO] user error: train-001 ' + pet_info.name + ' failed the training test');

      // console.debug() only shows when the "Verbose" level is turned on in the levels dropdown
      console.debug('[FILTER DEMO] user verbose: debug-001 hidden unless Verbose is checked');

      // A message from the BROWSER, not from our code: the browser writes this 404 error itself.
      // It lets you compare browser/network messages against the user messages above.
      fetch('api/filter-demo-missing.json');

      showPetMessage("Check the console and try the filters!");
    }
    //end of filters demo

    // Console log code start 
    // this happens after every button click, logging which action is taken
    function logPetAction(actionName) {
      action_log.push({
        action: pet_info.name,
        weight: pet_info.weight,
        happiness: pet_info.happiness,
        intelligence: pet_info.intelligence,
        timestamp: new Date().toLocaleString()
      });
      // console.log(action_log[action_log.length - 1]);

      //console.group will be apart of the collapsing everything in log
      // until the end is coded thats when it will close
      console.group('%c' + pet_info.name + ' - ' + actionName, 'color: #174b37; font-size: 13px; font-weight: bold;');

       console.info('Action completed: ' + actionName);
       //new console log for the pet's current stats after each action is taken, this will be logged in the console with custom styling

      //custom styling for the log of actions with two style strings 

      console.log(
        '%cStats now:%c weight ' + pet_info.weight + ' | happiness ' + pet_info.happiness + ' | intelligence ' + pet_info.intelligence,
        'background: #eaf2ed; color: #103929; font-weight: bold; padding: 2px 6px;',
        'color: inherit;'
      );
      
      //does checks for everything
      checkPetStatusInConsole();
      console.table(action_log, ['action', 'weight', 'happiness', 'intelligence', 'timestamp']);

      // console.groupEnd(): closes the group started above.
      console.groupEnd();
    }

    // Checks the pet's stats after an action and logs a warning or error when needed.
    // It is called from inside logPetAction, so its messages nest under the button press group.
    function checkPetStatusInConsole() {
      var weight = parseInt(pet_info.weight);
      var happiness = parseInt(pet_info.happiness);
      var intelligence = parseInt(pet_info.intelligence);

      // console.error(): shows red with a stack trace. Used for serious problems.
      // Here it catches broken data, such as a stat that is not a number.
      if (isNaN(weight) || isNaN(happiness) || isNaN(intelligence)) {
        console.error('Invalid stat detected: a value in pet_info is not a number.', pet_info);
      }

      // console.error() again: happiness at 0 is treated as a critical state.
      if (happiness === 0) {
        console.error(pet_info.name + ' is completely miserable! Happiness is at 0.');
      }
      // console.warn(): shows yellow. Used for things that are not broken but need attention.
      else if (happiness <= 2) {
        console.warn(pet_info.name + ' is getting unhappy. Happiness is down to ' + happiness + '.');
      }

      // warnings when weight hits the limits set in the button functions (max 30, min 5)
      if (weight >= 30) {
        console.warn(pet_info.name + ' is at the maximum weight (30). No more treats!');
      } else if (weight <= 5) {
        console.warn(pet_info.name + ' is at a very low weight (' + weight + ').');
      }
    }

    function checkAndUpdatePetInfoInHtml() {
      checkWeightAndHappinessBeforeUpdating();  
      updatePetInfoInHtml();
    }
    
    function checkWeightAndHappinessBeforeUpdating() {
      // add conditional so if weight is lower than zero.
      if (parseInt(pet_info.weight) < 0) {
        pet_info.weight = 0;
      }
      //adding another conditional for tail wagging, if happiness is lower than 0.
      if (parseInt(pet_info.happiness) < 0) {
        pet_info.happiness = 0;
      }
    }
    
    // updates your HTML with the current values in your pet_info object
    function updatePetInfoInHtml() {
      $('.name').text(pet_info['name']);
      $('.weight').text(pet_info['weight']);
      $('.happiness').text(pet_info['happiness']);
      // added show the intelligence value in the page
      $('.intelligence').text(pet_info['intelligence']);
    }
  
    //this i might need to i have it all commented out ctl / to uncomment 
    // function checkAndUpdatePetInfoInHtml() {
    //   checkWeightAndHappinessBeforeUpdating();  
    //   updatePetInfoInHtml();
    // }
    
    // function checkWeightAndHappinessBeforeUpdating() {
    //   // Add conditional so if weight is lower than zero.
    //   if (parseInt(pet_info.weight) < 0) {
    //     pet_info.weight = 0;
    //   }
    //   //adding another conditional for tail wagging, if happiness is lower than 0.
    //   if (parseInt(pet_info.happiness) < 0) {
    //     pet_info.happiness = 0;
    //   }
    // }
    
    // // Updates your HTML with the current values in your pet_info object
    // function updatePetInfoInHtml() {
    //   $('.name').text(pet_info['name']);
    //   $('.weight').text(pet_info['weight']);
    //   $('.happiness').text(pet_info['happiness']);
    // }
  