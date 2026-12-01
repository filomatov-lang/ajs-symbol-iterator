export default class Team {
  constructor(...characters) {
    this.characters = [...characters];
  }

  [Symbol.iterator] = function iteratorFn() {
    let index = 0;

    return {
      next: () => {
        if (index < this.characters.length) {
          const value = this.characters[index];
          index += 1;
          return { done: false, value };
        }
        return { done: true };
      },
    };
  };
}
