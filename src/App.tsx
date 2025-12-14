import ButtonDisabled from "./components/buttonDisabled";
import CheckboxControl from "./components/checkboxControl";
import Counter from "./components/counter";
import Input from "./components/input";
import Count from "./components/practice";
import Show from "./components/show";

function App() {
  return (
    <>
      <div className="w-full mx-auto">
        <Count />
      </div>
      <div>
        <Show />
      </div>

      <div>
        <Input />{" "}
      </div>
      <div>
        <Counter />{" "}
      </div>

      <div>
        <CheckboxControl />{" "}
      </div>

      <div>
        <ButtonDisabled />{" "}
      </div>
    </>
  );
}

export default App;
