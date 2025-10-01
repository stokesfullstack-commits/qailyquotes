let quotes = [
              'I’m a greater believer in luck, and I find the harder I work the more I have of it. – Thomas Jefferson',
              'There are no secrets to success. It is the result of preparation, hard work, and learning from failure. – Colin Powell',
              'Dreams don’t work unless you do. – John C. Maxwell',
              'Success is the sum of small efforts, repeated day in and day out. – Robert Collier',
             ]

             function randomQuotes(){
               let number =  Math.floor(Math.random() * quotes.length)
               return quotes[number]
             }


            console.log(randomQuotes())

