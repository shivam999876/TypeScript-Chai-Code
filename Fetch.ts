// Fetch API is a modern way to make HTTP requests in JavaScript
interface Todo{
    userId: number;
    id: number;
    titile: string;
    completed: boolean;
}

const fetchData = async () => {
    try{
        const response =  await fetch("https://jsonplaceholder.typicode.com/todos/1");
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Todo = await response.json();
    }catch (error: any) {
        console.error("Error fetching data:", error);
    }
}