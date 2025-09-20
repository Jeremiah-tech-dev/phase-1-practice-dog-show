document.addEventListener('DOMContentLoaded', () => {

	const tableBody = document.getElementById('table-body');

	function renderDogs(dogs) {
		tableBody.innerHTML = '';
		dogs.forEach(dog => {
			const tr = document.createElement('tr');
			tr.innerHTML = `
				<td>${dog.name}</td>
				<td>${dog.breed}</td>
				<td>${dog.sex}</td>
				<td><button class="edit-btn" data-id="${dog.id}">Edit</button></td>
			`;
			tableBody.appendChild(tr);
		});
	}

	function fetchDogs() {
		fetch('http://localhost:3000/dogs')
			.then(res => res.json())
			.then(renderDogs)
			.catch(err => {
				tableBody.innerHTML = '<tr><td colspan="4">Failed to load dogs</td></tr>';
			});
	}

	fetchDogs();
		const form = document.getElementById('dog-form');
		form.addEventListener('submit', function(e) {
			e.preventDefault();
			if (!currentDogId) return;
			const updatedDog = {
				name: form.name.value,
				breed: form.breed.value,
				sex: form.sex.value
			};
			fetch(`http://localhost:3000/dogs/${currentDogId}`, {
				method: 'PATCH',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(updatedDog)
			})
				.then(res => res.json())
				.then(() => {
					fetchDogs();
					form.reset();
					currentDogId = null;
				})
				.catch(err => {
					alert('Failed to update dog');
				});
		});
		let currentDogId = null;

		tableBody.addEventListener('click', function(e) {
			if (e.target.classList.contains('edit-btn')) {
				const tr = e.target.closest('tr');
				const tds = tr.querySelectorAll('td');
				const form = document.getElementById('dog-form');
				form.name.value = tds[0].textContent;
				form.breed.value = tds[1].textContent;
				form.sex.value = tds[2].textContent;
				currentDogId = e.target.getAttribute('data-id');
			}
		});
})