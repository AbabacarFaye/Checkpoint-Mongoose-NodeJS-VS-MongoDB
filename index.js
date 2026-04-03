// Create Person Schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  favoriteFoods: [String]
});

// Create Model
const Person = mongoose.model('Person', personSchema);

// Create new person document
const person = new Person({
  name: "John",
  age: 25,
  favoriteFoods: ["pizza", "burger"]
});

// Save person to database
person.save(function(err, data) {
  if (err) return console.error(err);
  console.log("Person saved:", data);
});


const arrayOfPeople = [
  { name: "Mary", age: 22, favoriteFoods: ["rice", "fish"] },
  { name: "Peter", age: 30, favoriteFoods: ["burrito"] },
  { name: "John", age: 28, favoriteFoods: ["pizza"] }
];

Person.create(arrayOfPeople, function(err, data) {
  if (err) return console.error(err);
  console.log("People created:", data);
});

function findPeopleByName(personName, done) {
  Person.find({ name: personName }, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}


function findOneByFood(food, done) {
  Person.findOne({ favoriteFoods: food }, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

function findPersonById(personId, done) {
  Person.findById(personId, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

function findEditThenSave(personId, done) {
  const foodToAdd = "hamburger";

  Person.findById(personId, function(err, person) {
    if (err) return done(err);

    person.favoriteFoods.push(foodToAdd);

    person.save(function(err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
}


function findAndUpdate(personName, done) {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    function(err, updatedDoc) {
      if (err) return done(err);
      done(null, updatedDoc);
    }
  );
}


function removeById(personId, done) {
  Person.findByIdAndRemove(personId, function(err, removedDoc) {
    if (err) return done(err);
    done(null, removedDoc);
  });
}

function removeManyPeople(done) {
  Person.remove({ name: "Mary" }, function(err, result) {
    if (err) return done(err);
    done(null, result);
  });
}

function queryChain(done) {
  Person.find({ favoriteFoods: "burrito" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec(function(err, data) {
      if (err) return done(err);
      done(null, data);
    });
}