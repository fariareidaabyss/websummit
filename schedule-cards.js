const scheduleGrid = document.getElementById("schedule-grid");

const card_dictionary = {
	15: [
		{ title: "Manus and the Rise of General-Purpose AI Agents", speaker: "Tao Zhang", time: "10:00" }
	],
	16: [
		{ title: "Humanoids and Quadrupeds: Unitree’s Road to Mass Production", speaker: "Li Chen", time: "14:00" }
	],
	17: [
		{ title: "Xiaomi’s View on AI: Connecting Phones, Cars and Homes", speaker: "Fei Xu", time: "15:30" }
	],
	18: [
		{ title: "Vibe Coding with Replit Agent", speaker: "Michele Catasta", time: "11:00" }
	],
	19: [
		{ title: "MiniCPM and the Case for On-Device Models", speaker: "Dahai Li", time: "16:00" }
	],
	20: [
		{ title: "Tencent’s Playbook for Investing in AI", speaker: "Ling Ge", time: "11:30" },
		{ title: "The State of Self-Driving Vehicles", speaker: "Leo Haojun Wang", time: "15:00" }
	],
	21: [
		{ title: "From Text to Video: MiniMax’s Multimodal Models Go Global", speaker: "Alan Shen", time: "12:00" }
	]
};

function UnpackDictionary(firstDay, lastDay) {
	return Object.entries(card_dictionary)
		.filter(([day]) => Number(day) >= firstDay && Number(day) <= lastDay)
		.flatMap(([day, sessions]) =>
			sessions.map((session) => ({ ...session, day: Number(day) })),
		);
}

function RenderSchedule(order) {
	const firstDay = Number(order.start.slice(8));
	const lastDay = Number(order.end.slice(8));

	const pool = UnpackDictionary(firstDay, lastDay);

	const featured = [];
	while (featured.length < 4 && pool.length > 0) {
		const index = Math.floor(Math.random() * pool.length);
		featured.push(pool.splice(index, 1)[0]);
	}

	featured.sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));

	scheduleGrid.innerHTML = "";

	for (const session of featured) {
		scheduleGrid.innerHTML += `
      <div class="tickets-schedule-item-wrapper">
        <div class="schedule-when">
          <time>${session.time}</time>
          <time>${session.day} Mar</time>
        </div>
        <div class="schedule-what">
          <h4>${session.title}</h4>
          <span>${session.speaker}</span>
        </div>
      </div>`;
	}
}