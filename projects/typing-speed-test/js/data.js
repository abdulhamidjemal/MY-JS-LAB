(() => {
  const passages = [
    "Learning to code is a journey that requires patience, curiosity, and consistent practice. Every small project helps you understand a new idea and become a better problem solver.",
    "Technology continues to change the world around us. Developers use creativity and logical thinking to build useful tools that help people communicate, learn, and work.",
    "Success is built through small actions repeated every day. Stay curious, keep learning, and remember that progress matters more than perfection.",
    "A good programmer does not simply write code. A good programmer understands problems, explores possible solutions, tests ideas, and improves the result.",
    "Education gives people the knowledge and confidence to explore opportunities. Reading, practicing, and sharing ideas can create meaningful change."
  ];

  let previousIndex = -1;

  window.TypingData = {
    passages,

    getRandom() {
      if (!passages.length) {
        return "Practice typing to improve your skills.";
      }

      if (passages.length === 1) {
        return passages[0];
      }

      let index;

      do {
        index = Math.floor(Math.random() * passages.length);
      } while (index === previousIndex);

      previousIndex = index;

      return passages[index];
    }
  };
})();
