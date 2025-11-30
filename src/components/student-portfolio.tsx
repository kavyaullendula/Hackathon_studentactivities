import { Download, Share2, FileText } from 'lucide-react';
import { User } from '../App';

export function StudentPortfolio({ user }: { user: User }) {
  const generatePDF = () => {
    alert('Generating PDF portfolio... This will download shortly.');
  };

  const sharePortfolio = () => {
    const link = `https://school.edu/portfolio/${user.id}`;
    navigator.clipboard.writeText(link);
    alert('Portfolio link copied to clipboard!');
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">My Portfolio</h1>
          <p className="text-gray-600">Showcase your achievements and download as PDF</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={sharePortfolio}
            className="flex items-center gap-2 px-4 py-2 border border-purple-500 text-purple-500 rounded-lg hover:bg-purple-50"
          >
            <Share2 className="w-5 h-5" />
            Share Link
          </button>
          <button
            onClick={generatePDF}
            className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600"
          >
            <Download className="w-5 h-5" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-12 max-w-4xl mx-auto">
        <div className="text-center mb-8 pb-8 border-b">
          <h2 className="text-4xl mb-2">{user.name}</h2>
          <p className="text-xl text-gray-600 mb-4">{user.class} • Section {user.section}</p>
          <div className="flex justify-center gap-8 text-sm">
            <div><span className="text-purple-600">8</span> Achievements</div>
            <div><span className="text-purple-600">1450</span> Points</div>
            <div>Rank <span className="text-purple-600">#3</span></div>
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <h3 className="text-2xl mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6 text-purple-500" />
              Summary
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Highly motivated student with a proven track record of excellence in extracurricular activities, 
              particularly in sports and science. Demonstrated leadership as Student Council President and 
              consistent participation in community service initiatives. Seeking opportunities to further 
              develop skills and contribute to academic and community growth.
            </p>
          </section>

          <section>
            <h3 className="text-2xl mb-4">Key Achievements</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <div className="mb-1">State Swimming Championship - Gold Medal (2025)</div>
                  <div className="text-sm text-gray-600">First place in 200m freestyle, set new school record</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <div className="mb-1">Science Fair Excellence Award (2025)</div>
                  <div className="text-sm text-gray-600">Best project award at district science fair</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <div className="mb-1">Student Council President (2025)</div>
                  <div className="text-sm text-gray-600">Elected leader of student body</div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-2xl mb-4">Skills & Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {['Leadership', 'Team Collaboration', 'Public Speaking', 'Research', 'Athletic Performance', 'Community Service'].map((skill) => (
                <span key={skill} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-2xl mb-4">Community Service</h3>
            <p className="text-gray-700">
              200+ hours of volunteer work at local food bank and animal shelter. 
              Active member of school's community outreach program.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-gray-500">
          <p>Generated from Achievement Management System</p>
          <p className="mt-1">Springfield High School • {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
}
