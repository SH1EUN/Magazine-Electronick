import { useState } from "react";
import "./index.css";

export const App = () => {
	const [students] = useState([
		{ id: 1, name: "Аманбек", grades: [4, 5, 3], absent: 1 },
		{ id: 2, name: "Азизбек", grades: [5, 5, 4], absent: 0 },
		{ id: 3, name: "Абдулла", grades: [3, 4, 4], absent: 2 },
	]);

	const getAverage = (grades) => {
		const sum = grades.reduce((a, b) => a + b, 0);
		return (sum / grades.length).toFixed(2);
	};

	return (
		<div className="container">
			<h1>📚 Электронный дневник учителя</h1>

			<table>
				<thead>
					<tr>
						<th>Ученик</th>
						<th>Оценки</th>
						<th>Средний балл</th>
						<th>Пропуски</th>
						<th>Статус</th>
					</tr>
				</thead>

				<tbody>
					{students.map((student) => {
						const avg = getAverage(student.grades);

						return (
							<tr key={student.id}>
								<td>{student.name}</td>
								<td>{student.grades.join(", ")}</td>
								<td>{avg}</td>
								<td>{student.absent}</td>
								<td
									className={student.absent > 1 ? "status-bad" : "status-good"}>
									{student.absent > 1 ? "⚠️ Много пропусков" : "✅ Нормально"}
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
};
