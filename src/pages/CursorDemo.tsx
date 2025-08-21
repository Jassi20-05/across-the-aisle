import TargetCursor from '@/components/TargetCursor';

export default function CursorDemo() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <TargetCursor 
        spinDuration={2}
        hideDefaultCursor={true}
      />
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Hover over the elements below</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button className="cursor-target bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-lg transition-colors">
            Click me!
          </button>
          
          <div className="cursor-target bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-2">Hover target</h3>
            <p className="text-gray-600">This is a hoverable element with the cursor-target class</p>
          </div>
          
          <div className="cursor-target bg-green-500 hover:bg-green-600 text-white p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Green Box</h3>
            <p>Another hover target</p>
          </div>
          
          <div className="cursor-target bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Purple Box</h3>
            <p>More hoverable content</p>
          </div>
        </div>
        
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Non-hoverable elements</h2>
          <p className="text-gray-700 mb-4">
            These elements don't have the cursor-target class, so the custom cursor won't appear when hovering over them.
          </p>
          <div className="bg-gray-200 p-4 rounded">
            <p>This is a regular element without cursor-target class</p>
          </div>
        </div>
      </div>
    </div>
  );
}
