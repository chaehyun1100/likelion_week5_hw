const person ={
    name: "아기사자",
    age: 13,
    introduce: function() {
        console.log(`이름은 ${this.name}이고 나이는 ${this.age} 입니다`)
    }
}

const horse = {
    name: "적토마",
    age: 3,
    owner: person,
    introduce: function() {
        console.log(`이름은 ${this.name}이고 나이는 ${this.age} 입니다`)
    }
}

horse.introduce();
person.introduce();