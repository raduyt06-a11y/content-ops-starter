import * as React from 'react';
import classNames from 'classnames';

export default function AIAssistantBlock(props) {
    const { elementId, className } = props;
    const [question, setQuestion] = React.useState('');
    const [messages, setMessages] = React.useState<Array<{ type: 'question' | 'answer'; text: string }>>([]);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState('');
    const messagesEndRef = React.useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    React.useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!question.trim()) {
            return;
        }

        const currentQuestion = question.trim();
        setQuestion('');
        setError('');
        setIsLoading(true);

        // Add question to messages
        setMessages(prev => [...prev, { type: 'question', text: currentQuestion }]);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ question: currentQuestion }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to get response');
            }

            // Add answer to messages
            setMessages(prev => [...prev, { type: 'answer', text: data.answer }]);
        } catch (err) {
            console.error('Error calling chat API:', err);
            setError(err instanceof Error ? err.message : 'A apărut o eroare. Vă rugăm încercați din nou.');
            // Remove the question if the API call failed
            setMessages(prev => prev.slice(0, -1));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div
            id={elementId || null}
            className={classNames('sb-component', 'sb-component-block', 'sb-component-ai-assistant-block', className)}
        >
            <div className="max-w-4xl mx-auto">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                        Asistent AI - Întreabă despre Fukushima
                    </h3>

                    <div className="mb-4 h-96 overflow-y-auto bg-gray-50 dark:bg-gray-900 rounded-lg p-4 space-y-4">
                        {messages.length === 0 && (
                            <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                                Pune o întrebare despre dezastrul nuclear de la Fukushima din 2011...
                            </div>
                        )}

                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={classNames(
                                    'p-4 rounded-lg',
                                    message.type === 'question'
                                        ? 'bg-blue-100 dark:bg-blue-900 ml-8'
                                        : 'bg-green-100 dark:bg-green-900 mr-8'
                                )}
                            >
                                <div className="font-semibold mb-1 text-sm text-gray-700 dark:text-gray-300">
                                    {message.type === 'question' ? 'Tu' : 'Asistent AI'}
                                </div>
                                <div className="text-gray-900 dark:text-gray-100 whitespace-pre-wrap">
                                    {message.text}
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="bg-green-100 dark:bg-green-900 mr-8 p-4 rounded-lg">
                                <div className="font-semibold mb-1 text-sm text-gray-700 dark:text-gray-300">
                                    Asistent AI
                                </div>
                                <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                                    <div className="animate-pulse">Se gândește...</div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 rounded-lg">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex gap-2">
                        <input
                            type="text"
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="Scrie întrebarea ta aici..."
                            disabled={isLoading}
                            className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white disabled:opacity-50"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !question.trim()}
                            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Se trimite...' : 'Întreabă'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
