const { ethers } = require("hardhat")

async function main() {
    const SimpleStorageFactory = await ethers.getContractFactory(
        "SimpleStorage"
    )
    console.log("Deplying contract....")
    const simpleStorage = await SimpleStorageFactory.deploy()
    console.log(`Deployed contract to:${simpleStorage.target}`)

    const currentValue = await simpleStorage.retrieve()
    console.log(`Current value is:${currentValue}`)

    const transactionResponse = await simpleStorage.store(7)
    await transactionResponse.wait(1)
    const updateValue = await simpleStorage.retrieve()
    console.log(`Update value is: ${updateValue}`)
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })
