"use server"
export async function getCars() {
    try {
        const response = await fetch('http://localhost:3001/cars/Allcars', {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch profile`);
        }
        const data = await response.json();
        return data
    } catch (err) {
        console.error("API error", err);
        throw err;
    }
}

export async function addNewCar(data) {

    try {
        const response = await fetch(`http://localhost:3001/cars/addCar`, {
            method: "POST",
            body: data,

        });

        if (!response.ok) {
            throw new Error(`Failed : ${response.statusText}`);
        }
        return "request send";
    } catch (e) {
        console.error("API error", e);
        throw e;
    }
}

export async function updateCar(data,registrationNumber) {
    try {
        const response = await fetch(`http://localhost:3001/cars/updateCar/${registrationNumber}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Failed to  add sales`);
        }

        const result = await response.json();
        console.log(result)

        return result;
    } catch (err) {
        console.error("API error", err);
        throw err;
    }
}

export async function getCCarById(registrationNumber) {
    try {
        const response = await fetch(`http://localhost:3001/cars/car/${registrationNumber}`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch profile`);
        }
        const data = await response.json();
        return data
    } catch (err) {
        console.error("API error", e);
        throw e;
    }
}


export async function getSales() {
    try {
        const response = await fetch(`http://localhost:3001/sales/getAllSales`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch profile`);
        }
        const data = await response.json();
        return data
    } catch (err) {
        console.error("API error", e);
        throw e;
    }
}

export async function updateSale(data,registrationNumber) {
    try {
        const response = await fetch(`http://localhost:3001/sales/updateSales/${registrationNumber}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Failed to  update sales`);
        }

        const result = await response.json();
        console.log(result)

        return result;
    } catch (err) {
        console.error("API error", err);
        throw err;
    }
}

export async function getInspections() {
    try {
        const response = await fetch(`http://localhost:3001/inspection/allInspections`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch profile`);
        }
        const data = await response.json();
        return data
    } catch (err) {
        console.error("API error", e);
        throw e;
    }
}

export async function updateInspections(data,registrationNumber) {
    try {
        const response = await fetch(`http://localhost:3001/inspection/updateInspections/${registrationNumber}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Failed to  update the Inspections `);
        }

        const result = await response.json();
        console.log(result)

        return result;
    } catch (err) {
        console.error("API error", err);
        throw err;
    }
}

export async function getAvlCars() {
    try {
        const response = await fetch(`http://localhost:3001/cars/availableToSale`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch profile`);
        }
        const data = await response.json();
        return data
    } catch (err) {
        console.error("API error", e);
        throw e;
    }

}

export async function addNewSale(data) {
    try {
        const response = await fetch(`http://localhost:3001/sales/add`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Failed to  add sales`);
        }

        const result = await response.json();
        return result;
    } catch (err) {
        console.error("API error", err);
        throw err;
    }
}

export async function addNewInspection(data) {
    try {
        console.log(data)
        const response = await fetch(`http://localhost:3001/inspection/addInspection`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch data`);
        }

        const result = await response.json();
        return result;
    } catch (err) {
        console.error("API error", err);
        throw err;
    }
}

export async function getSystemState() {
    try {
        const response = await fetch('http://localhost:3001/cars/stats', {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch profile`);
        }
        const data = await response.json();
        return data
    } catch (err) {
        console.error("API error", err);
        throw err;
    }
}
