//  Is Object Empty
let isEmpty = function (obj) {
    if(Object.keys(obj).length === 0){
        return console.log(true)
    }else {
        return console.log(false)
    }
};

// let dataDumy = {};
isEmpty({"x": 5, "y": 42})