import { lazy, Suspense, useState } from "react"

const Table = lazy(() => import("./pages/ExamineeTable" ));
const Form = lazy(() => import('./pages/Form'));

function App() {

  const [activeView, setActiveView] = useState(null);
  const [selectedExaminee, setSelectedExaminee] = useState(null);

  const handleEditClick = (examinee) => {
    setSelectedExaminee(examinee);
    setActiveView('form');
  }

  return (
    <div>
      <div className="button-container">
        <button onClick={() => {setActiveView('form')}}>Show Form</button><br />
        <hr />
        <button onClick={() => {setActiveView('table')}}>Show Table</button><br />
        <hr />
        <button onClick={() => {setActiveView(null); setSelectedExaminee(null)}}>Clear</button>
      </div>

      <div className="component-container">
        <Suspense fallback={<p>Loading...</p>}>
          {activeView === 'form' && (
            <div>
              <h2>Registration Form</h2>
              <Form
                selectedExaminee = {selectedExaminee}
                setActiveView = {setActiveView}
              ></Form>
            </div>
          )}
          {activeView === 'table' && (
            <div>
              <Table onEdit={handleEditClick}></Table>
              <br />
            </div>
          )}
        </Suspense>
      </div>
    
    </div>
  )
}

export default App
