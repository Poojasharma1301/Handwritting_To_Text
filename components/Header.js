export default function Header() {
	return (
		<div className={"p-2 border-b fixed w-full z-50 bg-white"}>
			<div className={"max-w-5xl mx-auto flex items-center justify-between"}>
				<div className="flex items-center">
					<img src="https://cdn.pixabay.com/photo/2017/03/16/21/18/logo-2150297_640.png" alt="Logo" className="h-12 mr-2" />
					<h1
						className={"font-caveat text-transparent bg-clip-text text-3xl font-bold bg-gradient-to-r from-[#161716] to-[#161716] pr-4"}>
						Handwritting To Text
					</h1>
				</div>
				{/* You can add more elements like buttons or links here */}
			</div>
		</div>
	)
}