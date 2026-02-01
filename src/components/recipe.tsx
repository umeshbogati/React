interface Props{
    dishName: string
}

function Recipe ({ dishName }: Props){
    return (
        <div className="recipe">
            <h2>{dishName} Recipe</h2>
            <ol>
                <li>Boil noodles</li>
                <li>Heat oil</li>
                <li>Add vegetables</li>
                <li>Add spices</li>
                <li>Mix noodles</li>
                <li>Serve hot</li>
            </ol>
        </div>
    )
}

export default Recipe