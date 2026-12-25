/* Labs (1.1): practice items written for this app from the teaching in Beck JS, Cognitive Behavior Therapy: Basics and Beyond, 3rd ed. (2021), with book page numbers.
   Clients in the items are made up, except Abe and Maria, who are the book's. Screens: js/labs.js. */
window.CBB_LABS = {
 "labs": [
  {
   "id": "thoughts",
   "title": "Automatic thoughts lab",
   "sub": "Chapters 12 to 15: catch the thought, name the error, question it.",
   "drills": [
    {
     "id": "sort",
     "title": "Sort it",
     "icon": "list",
     "sub": "Situation, thought, emotion, or not the actual words yet?",
     "fixed": true,
     "items": [
      {
       "id": "la-sort-01",
       "q": "A call-centre agent says: 'When the caller hung up on me, I thought, **I am useless at this**, and I felt low.' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 1,
       "why": "These are the words that went through the agent's mind, between the event and the feeling.",
       "whyNot": [
        "The trigger is the caller hanging up.",
        "",
        "The emotion is feeling low.",
        "The agent gives the actual words, not a summary of them."
       ],
       "page": 214
      },
      {
       "id": "la-sort-02",
       "q": "A student says: '**I noticed my heart was racing before the recitation.** Then I thought, something is wrong with me.' In this chain, what is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 0,
       "why": "A physical sensation can itself be the trigger that an automatic thought responds to.",
       "whyNot": [
        "",
        "The thought comes next: something is wrong with me.",
        "A racing heart is a body response, not an emotion word.",
        "It reports what happened in the body, not a reading of a thought."
       ],
       "page": 213
      },
      {
       "id": "la-sort-03",
       "q": "Asked what went through her mind after the head nurse corrected her, a nurse answers: '**I think I was just being defensive.**' What is this?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 3,
       "why": "She is explaining her reaction afterwards. It may or may not be what she actually thought.",
       "whyNot": [
        "The correction by the head nurse is the trigger.",
        "These may not be the words that passed through her mind at the time.",
        "Being defensive describes a stance, not a feeling such as sad or angry.",
        ""
       ],
       "page": 219
      },
      {
       "id": "la-sort-04",
       "q": "A teacher says: 'I kept putting off checking the test papers. **Seeing that I was putting it off**, I thought, I am so lazy.' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 0,
       "why": "The client's own behaviour can be the trigger for a new automatic thought.",
       "whyNot": [
        "",
        "The thought that follows is that the teacher is lazy.",
        "No feeling is named in the bold words.",
        "It points to a behaviour that was noticed, not a gloss on an earlier thought."
       ],
       "page": 213
      },
      {
       "id": "la-sort-05",
       "q": "A jeepney driver says: 'When the fuel price went up again, **I felt like I can never catch up**.' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 1,
       "why": "Although it begins with 'I felt', the words state an idea about the future, so it is a thought.",
       "whyNot": [
        "The trigger is the rise in fuel price.",
        "",
        "'Felt like' here introduces an idea, not an emotion such as anxious or sad.",
        "The idea is stated directly and can be examined."
       ],
       "page": 233
      },
      {
       "id": "la-sort-06",
       "q": "Asked what was going through his mind as he entered the empty boarding house, a student says: '**I was lonely and really down.**' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 2,
       "why": "He has answered a question about thoughts with feelings. The therapist would then ask what thought or image led to them.",
       "whyNot": [
        "The trigger is entering the empty boarding house.",
        "No idea or image is stated, only how he felt.",
        "",
        "He is naming feelings, not offering a reading of what he thought."
       ],
       "page": 234
      },
      {
       "id": "la-sort-07",
       "q": "A sales clerk says: '**I guess I was worried about what my supervisor would tell me.**' What is this?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 3,
       "why": "The thought is buried in a description. The actual words might be something like 'She will scold me.' You would gently ask for the exact words.",
       "whyNot": [
        "No event is described here.",
        "It mentions worry, but the whole sentence is an indirect account of a thought.",
        "The exact words that passed through the clerk's mind are still missing.",
        ""
       ],
       "page": 220
      },
      {
       "id": "la-sort-08",
       "q": "A tricycle driver says of his son's message asking for tuition money: '**Naku!** That was all I thought.' What is **Naku**?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 1,
       "why": "It is an automatic thought in telegraphic form. You would ask what it meant so that it can be evaluated.",
       "whyNot": [
        "The message about tuition is the trigger.",
        "",
        "It stands for an idea; the feeling that goes with it has not been named.",
        "It is what actually went through his mind, though not yet spelled out."
       ],
       "page": 220
      },
      {
       "id": "la-sort-09",
       "q": "A new graduate waiting for board results says: '**What if I don't pass?** It keeps popping into my head.' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 1,
       "why": "Automatic thoughts are sometimes worded as questions. Restating it as a statement makes it easier to examine.",
       "whyNot": [
        "The waiting is the situation, not the question itself.",
        "",
        "The question carries a concern but names no feeling.",
        "These are the words in the client's mind, not a summary of them."
       ],
       "page": 221
      },
      {
       "id": "la-sort-10",
       "q": "A vendor says: 'When sales were slow, I thought I might not make rent, and **I felt anxious**.' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 2,
       "why": "Anxious is a single feeling word. Here 'felt' really does refer to an emotion.",
       "whyNot": [
        "Slow sales are the trigger.",
        "The thought is that rent might not get paid.",
        "",
        "It names a feeling directly and offers no reading of a thought."
       ],
       "page": 233
      },
      {
       "id": "la-sort-11",
       "q": "A security guard says: '**I saw my classmates' photos from a reunion I missed.** I thought, nobody noticed I was gone.' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 0,
       "why": "Seeing the photos is the external event that set off the thought.",
       "whyNot": [
        "",
        "The thought is that nobody noticed.",
        "No feeling is mentioned.",
        "It reports an event and does not restate a thought."
       ],
       "page": 212
      },
      {
       "id": "la-sort-12",
       "q": "After blushing in front of a new officemate, a clerk says: '**I suppose I was wondering whether she found me odd.**' What is this?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 3,
       "why": "It is a wordy, indirect report. The exact words were more likely something like 'She thinks I'm odd.'",
       "whyNot": [
        "Blushing and the officemate make up the situation.",
        "The thought is there but hidden; these are not the words as they occurred.",
        "No emotion is named.",
        ""
       ],
       "page": 220
      },
      {
       "id": "la-sort-13",
       "q": "A mother says: 'My daughter did not call on Sunday, and **I felt hurt**.' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 2,
       "why": "Hurt is an emotion. The therapist would accept it and, if useful, look for the thought behind it.",
       "whyNot": [
        "The missed call is the trigger.",
        "No idea about why she did not call has been stated yet.",
        "",
        "It is a direct feeling word, not a summary of thinking."
       ],
       "page": 230
      },
      {
       "id": "la-sort-14",
       "q": "A programmer says: 'After a third cup at the party I thought, **It's fine, everyone else is drinking too**.' What is the bold part?",
       "options": [
        "Situation or trigger",
        "Automatic thought",
        "Emotion",
        "Not the actual words yet"
       ],
       "answer": 1,
       "why": "This is a permission-giving automatic thought, stated in the client's own words.",
       "whyNot": [
        "The party and the drinks form the situation.",
        "",
        "No feeling is named.",
        "The words are reported as they came to mind."
       ],
       "page": 212
      }
     ]
    },
    {
     "id": "find",
     "title": "Find the thought",
     "icon": "quiz",
     "sub": "The client is stuck. Choose your next move.",
     "items": [
      {
       "id": "la-find-01",
       "q": "A nurse cannot say what she expects to think before tomorrow's endorsement, only that she will feel anxious. What is a good next step?",
       "options": [
        "'Why do you think that you are unable to tell me?'",
        "'Where do you feel it? Can you feel some of it now?'",
        "'Is it possible that the anxiety you expect has no real basis?'",
        "'Shall we practise slow breathing until it goes away?'"
       ],
       "answer": 1,
       "why": "Raising emotional and body arousal in the session can give the client better access to the thoughts.",
       "whyNot": [
        "This asks her to explain the difficulty and does not help her reach the thought.",
        "",
        "There is no thought yet to test.",
        "The aim here is to raise the feeling a little so the thought is easier to reach, not to lower it."
       ],
       "page": 222
      },
      {
       "id": "la-find-02",
       "q": "A student says he 'just felt awful' while alone in his dorm on Saturday, but cannot report a thought. What do you try?",
       "options": [
        "'Let us skip this and list your strengths for the week.'",
        "'Picture the room. It is Saturday, you are sitting there, and...?'",
        "'Why do you suppose that being alone bothers you as much as it does?'",
        "'Try to remember much harder. You surely must have been thinking something.'"
       ],
       "answer": 1,
       "why": "Describing the scene in detail and seeing it as if it were happening now often helps the thought surface.",
       "whyNot": [
        "It drops the problem before trying a simple technique.",
        "",
        "This asks for a reason, not for the thought.",
        "Pressure may leave him feeling that he has failed."
       ],
       "page": 223
      },
      {
       "id": "la-find-03",
       "q": "A call-centre agent felt upset while talking with her team leader and cannot say what went through her mind. You already asked her to describe it. What may help next?",
       "options": [
        "Give her your own best guess and ask her to adopt it",
        "Explain the distortion list and have her choose one",
        "Role play the talk, with you taking the leader's part",
        "Ask her to rate how reasonable her team leader was with her"
       ],
       "answer": 2,
       "why": "When another person is involved, re-creating the exchange in a role play can bring the thoughts out.",
       "whyNot": [
        "She may agree with a guess that was never her thought.",
        "A distortion can be named only once there is a thought.",
        "",
        "That evaluates the event before any thought has been found."
       ],
       "page": 223
      },
      {
       "id": "la-find-04",
       "q": "A teacher says, 'I have no idea what I will think when I face the parents.' You suspect he expects trouble. What might you say?",
       "options": [
        "'I doubt you will be thinking, this is going to go so well?'",
        "'I expect you will be thinking that they all dislike you?'",
        "'Most teachers find that parents are quite kind, don't they?'",
        "'What would you tell a fellow teacher who was feeling like this?'"
       ],
       "answer": 0,
       "why": "Offering a thought opposite to the likely one sometimes helps the client state the real one.",
       "whyNot": [
        "",
        "Supplying your guess risks his agreeing with words that were not his.",
        "This is reassurance and elicits nothing.",
        "A distancing question evaluates a thought that has not yet been identified."
       ],
       "page": 224
      },
      {
       "id": "la-find-05",
       "q": "A vendor cannot find any words for what went through her mind when her stall was moved to a back corner. Which question may work?",
       "options": [
        "'What did it mean to you when they moved your stall to the back?'",
        "'Was the new corner really as bad as it seemed to you then?'",
        "'Who do you think is to blame for moving your stall?'",
        "'What have the other vendors been saying to you about the new corner?'"
       ],
       "answer": 0,
       "why": "Asking what the situation meant to the client is one way to reach a hard-to-catch thought.",
       "whyNot": [
        "",
        "This starts to question a thought that has not been found.",
        "Blame is not a way of eliciting her thought.",
        "Other people's views do not show what went through her mind."
       ],
       "page": 225
      },
      {
       "id": "la-find-06",
       "q": "A security guard says that when the schedule came out he thought only, 'Hay.' What do you ask first?",
       "options": [
        "'What is the evidence for and against Hay?'",
        "'Can you spell that out for me? Hay means what?'",
        "'How true do you think Hay is, from 0 to 100?'",
        "'Could Hay be a sign of a deeper core belief?'"
       ],
       "answer": 1,
       "why": "A telegraphic thought is hard to evaluate, so you first ask for its meaning.",
       "whyNot": [
        "There is no statement yet to weigh.",
        "",
        "Belief cannot sensibly be rated until the idea is clear.",
        "It is too early to look for a core belief."
       ],
       "page": 220
      },
      {
       "id": "la-find-07",
       "q": "A new graduate reports the thought, 'What if I fail the interview?' What is the best next move?",
       "options": [
        "Reassure her that most of the applicants do well enough in the end",
        "Ask her to stop asking herself questions like that",
        "Ask what she fears could happen, then put it as a statement",
        "Look for proof on both sides of the question as worded"
       ],
       "answer": 2,
       "why": "A question is not easy to evaluate, so guide the client to put the concern as a statement first.",
       "whyNot": [
        "Reassurance leaves the actual concern unspoken.",
        "Forbidding the thought does not identify what she fears.",
        "",
        "A question is hard to weigh until it becomes a statement."
       ],
       "page": 221
      },
      {
       "id": "la-find-08",
       "q": "You ask what a client was thinking when her in-law arrived unannounced. She says, 'I was probably projecting my own stress.' What now?",
       "options": [
        "'What words or pictures actually went through your mind?'",
        "'Good insight. What are you usually projecting on others?'",
        "'Let us test whether you really were projecting it then.'",
        "'So your own stress is what the automatic thought was. Is that right?'"
       ],
       "answer": 0,
       "why": "She has given an interpretation. You are after the actual words or images.",
       "whyNot": [
        "",
        "This follows the interpretation further from the thought.",
        "Testing the interpretation does not reveal what she thought at the time.",
        "An explanation of herself is not the thought, and stress is not one either."
       ],
       "page": 219
      },
      {
       "id": "la-find-09",
       "q": "A client says, 'I thought, my savings are almost gone, and I felt sad.' He adds that he also felt scared. What do you do?",
       "options": [
        "Choose sadness and leave the fear for another month",
        "Ask what was going through his mind when he felt scared",
        "Correct him, since one thought gives just one emotion",
        "Ask him to say which of the two feelings is justified"
       ],
       "answer": 1,
       "why": "A second emotion points to another thought or stream of thoughts, so ask for it.",
       "whyNot": [
        "This may miss an important thought.",
        "",
        "One thought and feeling do not rule out others in the same situation.",
        "Emotions are not challenged; the task is to find the thought."
       ],
       "page": 216
      },
      {
       "id": "la-find-10",
       "q": "You have tried several ways and a client still cannot catch the thought. He looks tense and says, 'I am no good at this.' What is wise?",
       "options": [
        "Set the whole list of techniques as homework that night",
        "Tell him therapy cannot proceed without that thought",
        "Say these can be hard to catch, it is no big deal, and move on",
        "Carry on with each remaining technique until one works"
       ],
       "answer": 2,
       "why": "Too many techniques may make clients feel interrogated or that they have failed, so play down the difficulty.",
       "whyNot": [
        "More probing is likely to deepen his sense of failure.",
        "This raises the stakes; the book advises playing them down.",
        "",
        "Too many techniques may leave him feeling interrogated."
       ],
       "page": 225
      }
     ]
    },
    {
     "id": "distort",
     "title": "Name the distortion",
     "icon": "abc",
     "sub": "Which thinking error fits the thought?",
     "note": "Categories overlap, and one thought may hold more than one distortion, so some items accept two answers.",
     "notePage": 254,
     "items": [
      {
       "id": "la-distort-01",
       "q": "A student thinks, 'If I don't top the class, I am a complete failure.' Which distortion fits best?",
       "options": [
        "All-or-nothing thinking",
        "Mind reading",
        "Disqualifying or discounting the positive",
        "Personalization"
       ],
       "answer": 0,
       "why": "Only two outcomes are allowed, the top or total failure, with nothing in between.",
       "whyNot": [
        "",
        "No one else's thoughts are guessed.",
        "No positive experience is being dismissed.",
        "No one's behaviour is involved."
       ],
       "page": 253
      },
      {
       "id": "la-distort-02",
       "q": "A nurse thinks, 'I will freeze during the return demonstration and they will never let me stay.' Which distortion fits best?",
       "options": [
        "Emotional reasoning",
        "Catastrophizing (fortune-telling)",
        "Mental filter",
        "“Should” and “must” statements"
       ],
       "answer": 1,
       "why": "She predicts a bad future without weighing likelier outcomes.",
       "whyNot": [
        "She does not offer a feeling as proof.",
        "",
        "She is not dwelling on one detail of something that happened.",
        "No fixed rule about behaviour is stated."
       ],
       "page": 253
      },
      {
       "id": "la-distort-03",
       "q": "A client's family praised the handaan she cooked. She thinks, 'They are only being polite. It does not count.' Which fits best?",
       "options": [
        "Labeling",
        "Overgeneralization",
        "Disqualifying or discounting the positive",
        "Tunnel vision"
       ],
       "answer": 2,
       "why": "She rejects a positive experience as not counting.",
       "whyNot": [
        "She puts no global label on herself or anyone.",
        "She draws no sweeping conclusion beyond this event.",
        "",
        "She is not describing only the bad side of a situation."
       ],
       "page": 253
      },
      {
       "id": "la-distort-04",
       "q": "A driver thinks, 'I feel so guilty, so I must have done something terrible to my family,' though nothing shows this. Which fits best?",
       "options": [
        "Personalization",
        "Mental filter",
        "Magnification/minimization",
        "Emotional reasoning"
       ],
       "answer": 3,
       "why": "He treats the strength of a feeling as proof and overlooks evidence against it.",
       "whyNot": [
        "He is not explaining another person's behaviour.",
        "No single detail of a mixed picture is singled out.",
        "He is not weighing positives against negatives.",
        ""
       ],
       "page": 253
      },
      {
       "id": "la-distort-05",
       "q": "After one late delivery, a rider thinks, 'I am an idiot.' Which distortion fits best?",
       "options": [
        "Labeling",
        "Overgeneralization",
        "Magnification/minimization",
        "Catastrophizing (fortune-telling)"
       ],
       "answer": 0,
       "accept": [
        1
       ],
       "why": "He puts a fixed, global label on himself. Overgeneralization also fits, since one event leads to a sweeping verdict.",
       "whyNot": [
        "",
        "",
        "He is not comparing the weight of good and bad information.",
        "He makes no prediction about the future."
       ],
       "page": 253
      },
      {
       "id": "la-distort-06",
       "q": "A clerk thinks, 'My one spelling error shows how careless I am. The praise for the whole report means little.' Which fits best?",
       "options": [
        "Personalization",
        "Magnification/minimization",
        "Mind reading",
        "Disqualifying or discounting the positive"
       ],
       "answer": 1,
       "accept": [
        3
       ],
       "why": "The negative is blown up and the positive shrunk. Discounting the positive is also defensible, as the praise is set aside.",
       "whyNot": [
        "No one is said to be treating the clerk badly.",
        "",
        "No guess is made about what another person thinks.",
        ""
       ],
       "page": 253
      },
      {
       "id": "la-distort-07",
       "q": "A teacher's observation had many good remarks and one weak one. She thinks only of the weak one and concludes the class went badly. Which fits best?",
       "options": [
        "Mental filter",
        "Tunnel vision",
        "Catastrophizing (fortune-telling)",
        "“Should” and “must” statements"
       ],
       "answer": 0,
       "accept": [
        1
       ],
       "why": "One negative detail gets all the attention and the whole picture is lost. Tunnel vision is also defensible.",
       "whyNot": [
        "",
        "",
        "Her conclusion is about a past class, not a prediction.",
        "No rule about how anyone must behave is stated."
       ],
       "page": 253
      },
      {
       "id": "la-distort-08",
       "q": "A trainee presents a case and the consultant looks at his phone. She thinks, 'He thinks I did not prepare at all.' Which fits best?",
       "options": [
        "Labeling",
        "All-or-nothing thinking",
        "Mind reading",
        "Emotional reasoning"
       ],
       "answer": 2,
       "why": "She believes she knows what he is thinking and does not consider likelier explanations.",
       "whyNot": [
        "No global label is attached to anyone.",
        "She is not splitting outcomes into two extremes.",
        "",
        "No feeling is used as evidence."
       ],
       "page": 253
      },
      {
       "id": "la-distort-09",
       "q": "A man feels awkward at one barkada gathering and thinks, 'I just don't have it in me to keep friends.' Which fits best?",
       "options": [
        "Mind reading",
        "Disqualifying or discounting the positive",
        "Personalization",
        "Overgeneralization"
       ],
       "answer": 3,
       "why": "A single moment becomes a broad negative conclusion that reaches far past the situation.",
       "whyNot": [
        "He says nothing about what the others think.",
        "No positive event is being dismissed.",
        "He does not say others behaved badly because of him.",
        ""
       ],
       "page": 253
      },
      {
       "id": "la-distort-10",
       "q": "A canteen helper is snapped at by the cashier and thinks, 'She is rude today because of something I did.' Which fits best?",
       "options": [
        "Personalization",
        "Mind reading",
        "Mental filter",
        "Catastrophizing (fortune-telling)"
       ],
       "answer": 0,
       "accept": [
        1
       ],
       "why": "The helper takes the behaviour to be about them without weighing more plausible reasons. Mind reading is also defensible.",
       "whyNot": [
        "",
        "",
        "No single detail is pulled from a mixed picture.",
        "Nothing is predicted."
       ],
       "page": 254
      },
      {
       "id": "la-distort-11",
       "q": "A mother thinks, 'I must never raise my voice. It is awful that I did this morning.' Which distortion fits best?",
       "options": [
        "All-or-nothing thinking",
        "“Should” and “must” statements",
        "Labeling",
        "Emotional reasoning"
       ],
       "answer": 1,
       "why": "She holds a fixed rule for herself and overrates how bad it is to break it.",
       "whyNot": [
        "Her words show a rule about conduct more than a split into two extremes.",
        "",
        "She does not call herself by a global name.",
        "She does not argue from a feeling to a fact."
       ],
       "page": 254
      },
      {
       "id": "la-distort-12",
       "q": "A client says of the new barangay health centre, 'Nothing there is any good. The staff are cold, the queue is wrong, the place is useless.' Which fits best?",
       "options": [
        "Mind reading",
        "Catastrophizing (fortune-telling)",
        "Personalization",
        "Tunnel vision"
       ],
       "answer": 3,
       "why": "Only the negative side of the whole situation is being seen.",
       "whyNot": [
        "The client is not claiming to know anyone's private thoughts.",
        "The complaint is about the present, not a prediction.",
        "Nothing is said to happen because of the client.",
        ""
       ],
       "page": 254
      },
      {
       "id": "la-distort-13",
       "q": "A jeepney driver's friend did not wave back. He thinks, 'He must be fed up with me.' Which distortion fits best?",
       "options": [
        "“Should” and “must” statements",
        "Personalization",
        "Mind reading",
        "Magnification/minimization"
       ],
       "answer": 2,
       "accept": [
        1
       ],
       "why": "He decides what his friend is thinking without considering likelier reasons. Personalization is also defensible.",
       "whyNot": [
        "There is no rule about how the friend should behave.",
        "",
        "",
        "Good and bad information are not being weighed."
       ],
       "page": 253
      },
      {
       "id": "la-distort-14",
       "q": "A call-centre agent thinks, 'I just feel in my gut that tomorrow's shift will be a disaster, so it will be.' Which fits best?",
       "options": [
        "Labeling",
        "Personalization",
        "Emotional reasoning",
        "Catastrophizing (fortune-telling)"
       ],
       "answer": 2,
       "accept": [
        3
       ],
       "why": "A strong feeling is treated as proof. Catastrophizing also fits, since a bad future is predicted.",
       "whyNot": [
        "No one is given a global label.",
        "No one's behaviour is being explained.",
        "",
        ""
       ],
       "page": 253
      }
     ]
    },
    {
     "id": "question",
     "title": "Question it",
     "icon": "chat",
     "sub": "Match each Socratic question to its purpose.",
     "items": [
      {
       "id": "la-question-01",
       "q": "A student thinks, 'My groupmates think I am dead weight.' You want him to check how valid this is, starting with what supports it. Which do you ask?",
       "options": [
        "'What would you say to a friend of yours who had this same thought?'",
        "'What makes you think that this is how they see you?'",
        "'How would your life change if you stopped believing it?'",
        "'What could you do to cope if they did think that?'"
       ],
       "answer": 1,
       "why": "Evidence questions test validity. You help the client find the support first, then what speaks against it.",
       "whyNot": [
        "This is a distancing question.",
        "",
        "This asks about the impact of changing the thought.",
        "This is a decatastrophizing question."
       ],
       "page": 245
      },
      {
       "id": "la-question-02",
       "q": "A nurse is sure the charge nurse ignored her out of dislike. What is this for: 'Could there be another reason she did not greet you?'",
       "options": [
        "To open up other ways of looking at what happened",
        "To plan how she would cope if the worst turns out to be true",
        "To show what believing the thought is doing to her",
        "To settle on the next step she will take on duty"
       ],
       "answer": 0,
       "why": "An alternative explanation question looks for another reasonable account of the event.",
       "whyNot": [
        "",
        "That is the job of decatastrophizing questions.",
        "That is the job of impact questions.",
        "That is the job of problem-solving questions."
       ],
       "page": 246
      },
      {
       "id": "la-question-03",
       "q": "A vendor predicts that if sales stay low she will lose the stall. After asking how she could cope, you want to broaden her thinking. What comes next?",
       "options": [
        "'And what is the best thing that could happen with it?'",
        "'What makes you so sure that the sales will stay low?'",
        "'What would happen if you kept on repeating this to yourself?'",
        "'Which thinking error do you notice in that prediction?'"
       ],
       "answer": 0,
       "why": "Many clients find realistic outcomes hard to picture; asking for the best outcome can widen their view.",
       "whyNot": [
        "",
        "This returns to evidence and does not widen the range of outcomes.",
        "This looks at the effect of the thought, not at other outcomes.",
        "Labelling a distortion is a different technique."
       ],
       "page": 247
      },
      {
       "id": "la-question-04",
       "q": "A client says, 'This chest tightness means I am going to die,' and medical causes have been checked. Which question do you leave out?",
       "options": [
        "'What is the best that could happen from here?'",
        "'What feels like the worst part of dying to you?'",
        "'If you did die from it, how would you cope?'",
        "'What is the most realistic thing that will happen?'"
       ],
       "answer": 2,
       "why": "When the worst fear is death, you do not ask how the client would cope with it.",
       "whyNot": [
        "The best outcome remains a suitable question.",
        "Asking about the worst part of dying is an option you may use.",
        "",
        "The realistic outcome remains a suitable question."
       ],
       "page": 247
      },
      {
       "id": "la-question-05",
       "q": "A father thinks, 'My son does not want to hear from me,' and has not messaged him. What is this for: 'What happens if you keep telling yourself that?'",
       "options": [
        "To get some distance by thinking of another person",
        "To show what the thought does to mood and action",
        "To gather facts showing whether the son is upset",
        "To picture the worst and how he would manage it"
       ],
       "answer": 1,
       "why": "Impact questions help the client see the effects of believing the thought, and of changing it.",
       "whyNot": [
        "Distancing questions do that.",
        "",
        "Evidence questions do that.",
        "Decatastrophizing questions do that."
       ],
       "page": 247
      },
      {
       "id": "la-question-06",
       "q": "A teacher is harsh on herself for one failed lesson. You want her to gain some distance from the thought. Which do you ask?",
       "options": [
        "'If your co-teacher thought this, what would you tell her?'",
        "'What tells you the lesson failed, and what tells you not?'",
        "'What is the worst that could follow, and how would you cope?'",
        "'What would be a good thing for you to do about it now?'"
       ],
       "answer": 0,
       "why": "Imagining what you would say to someone close in the same spot helps create distance.",
       "whyNot": [
        "",
        "These are evidence questions.",
        "This is a decatastrophizing question.",
        "This is a problem-solving question."
       ],
       "page": 248
      },
      {
       "id": "la-question-07",
       "q": "A client looks worn out after you start on the fourth question in a long list, and two of the rest do not fit his thought. What do you do?",
       "options": [
        "Use only the questions that fit this thought and seem likely to help",
        "Finish every question on the list so that no part of the method is lost",
        "Drop evaluation for good and rely on reassurance instead",
        "Hand him the list to finish alone before the next session"
       ],
       "answer": 0,
       "why": "Not every question suits every thought, and a burdensome process may put clients off evaluating at all.",
       "whyNot": [
        "",
        "Using all of them may be cumbersome even when they apply.",
        "The thought can still be evaluated with fewer questions.",
        "He is already overloaded and has not yet shown that he can use it."
       ],
       "page": 245
      },
      {
       "id": "la-question-08",
       "q": "A tricycle driver thinks, 'I cannot pay the whole loan this month.' His figures show that this is true. What fits best?",
       "options": [
        "Label it catastrophizing and ask him to think more positively",
        "Put the matter aside, since true thoughts need no attention",
        "Work on the problem itself, and check what he concludes from it",
        "Keep asking for an alternative explanation until he doubts the figures"
       ],
       "answer": 2,
       "why": "With a valid thought you may problem solve, examine an unhelpful conclusion, or work on acceptance.",
       "whyNot": [
        "A true statement is not a distortion, and forced optimism is not even-handed.",
        "A true thought can still call for problem solving or acceptance.",
        "",
        "The figures support him, so doubting the fact is unfounded."
       ],
       "page": 257
      },
      {
       "id": "la-question-09",
       "q": "You and a student have just evaluated 'I can't finish my thesis,' and she sounds less distressed. You want her to keep the point. What next?",
       "options": [
        "Praise her effort and trust that the relief will last all week",
        "Ask her to sum it up, then have the response written down",
        "Move to a new problem and trust that she will remember it",
        "Give her a blank worksheet and ask her to start it afresh"
       ],
       "answer": 1,
       "why": "After evaluating a thought you ask the client to summarize, and the summary is written down so that she remembers it during the week.",
       "whyNot": [
        "Feeling better in session does not ensure that she will recall the response later.",
        "",
        "Clients may not remember their responses once the thought returns.",
        "This does not keep the response you have just reached."
       ],
       "page": 261
      },
      {
       "id": "la-question-10",
       "q": "A call-centre agent has not yet managed to evaluate a thought with you aloud. You are thinking of giving a Thought Record. What is advisable?",
       "options": [
        "Succeed at it verbally first, then try the form in session",
        "Assign the form for home, then review whatever he brings back to you",
        "Fill in the form for him at home through text messages",
        "Skip the questions and teach the columns by heart instead"
       ],
       "answer": 0,
       "why": "Make sure the client can complete the worksheet in session before it becomes an Action Plan task.",
       "whyNot": [
        "",
        "If it goes badly at home, he may decide that the form cannot help.",
        "The aim is for him to learn to use it himself, and this has not been tried in session.",
        "The questions are the core of the worksheet."
       ],
       "page": 270
      }
     ]
    }
   ]
  },
  {
   "id": "beliefs",
   "title": "Beliefs lab",
   "sub": "Chapters 3, 17 and 18: tell the levels apart and decide what to work on.",
   "drills": [
    {
     "id": "level",
     "title": "Which level?",
     "icon": "list",
     "sub": "Automatic thought, rule, attitude, assumption or core belief?",
     "fixed": true,
     "note": "A general “should”, “it’s bad to” or “if…, then…” idea can be voiced as an automatic thought. Go by whether it is tied to one situation or holds across many.",
     "notePage": 294,
     "items": [
      {
       "id": "lb-level-01",
       "q": "A call-centre agent hears a caller sigh. At once the words 'I'm handling this badly' go through her mind. Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 0,
       "why": "These are the actual words in her mind, tied to this one call, so it is an automatic thought.",
       "whyNot": [
        "",
        "It is not a standing 'should' that guides her.",
        "It does not state how bad something is in general.",
        "There is no general 'if..., then...' link.",
        "Nothing shows she means it about herself as a whole, across situations."
       ],
       "page": 35
      },
      {
       "id": "lb-level-02",
       "q": "A public school teacher lives by this idea in class, at home and with friends: 'I should never ask anyone to cover for me.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 1,
       "why": "It is a general 'I should' statement about how to behave, which is a rule.",
       "whyNot": [
        "It is not tied to one particular situation.",
        "",
        "It directs behaviour rather than judging something as bad or terrible.",
        "No condition and result are stated.",
        "It is a guide for action, not a global idea of who the teacher is."
       ],
       "page": 51
      },
      {
       "id": "lb-level-03",
       "q": "In many areas of life, a college student holds that 'It's terrible to disappoint people.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 2,
       "why": "It is a broad judgement of how bad something is, which the book classes as an attitude.",
       "whyNot": [
        "It is held across many areas, not sparked by one situation.",
        "It does not say what the student should or should not do.",
        "",
        "It has no 'if..., then...' form.",
        "It judges an event and is not a global idea about the self."
       ],
       "page": 36
      },
      {
       "id": "lb-level-04",
       "q": "A seafarer's wife has long assumed, in all sorts of situations, 'If I keep everyone happy, they will not leave me.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 3,
       "why": "It links a coping behaviour to a feared outcome in 'if..., then...' form, so it is a conditional assumption.",
       "whyNot": [
        "It applies broadly and is not one passing thought about one event.",
        "It does not take the 'I should' form.",
        "It does not call anything bad or terrible.",
        "",
        "It states a condition, not a global, fixed idea about the self."
       ],
       "page": 51
      },
      {
       "id": "lb-level-05",
       "q": "A jeepney driver fails a written exam. He thinks 'I'm a failure' and means it about himself as a whole person, in every part of life. Which level best fits what he means?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 4,
       "accept": [
        0
       ],
       "why": "Meant globally, it is a core belief voiced as an automatic thought, so it is both.",
       "whyNot": [
        "",
        "It is not a 'should' about behaviour.",
        "It is about who he is, not how bad an event is.",
        "No conditional link is stated.",
        ""
       ],
       "page": 51
      },
      {
       "id": "lb-level-06",
       "q": "A nursing student botches one return demonstration and thinks, 'I failed at that one.' Later she says she is still a capable student. Which level is the thought?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 0,
       "why": "The thought is about one task only, so it stays at the automatic thought level.",
       "whyNot": [
        "",
        "It sets no standard she must follow.",
        "It does not say that failing is terrible in general.",
        "It has no 'if..., then...' form.",
        "She still sees herself as capable, so it is not a global idea."
       ],
       "page": 51
      },
      {
       "id": "lb-level-07",
       "q": "A young accountant has a broad idea that guides him at work and at home: 'I shouldn't let myself get upset.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 1,
       "why": "A general 'I shouldn't' statement is a rule.",
       "whyNot": [
        "It is not linked to one specific moment.",
        "",
        "The attitude form would judge upset feelings as bad.",
        "It names no result of getting upset.",
        "It is about how to act, not a global idea of the self."
       ],
       "page": 294
      },
      {
       "id": "lb-level-08",
       "q": "Whether at church, at work or among cousins, a government clerk holds that 'It's bad to stand out.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 2,
       "why": "A general 'It's bad to' evaluation is an attitude.",
       "whyNot": [
        "It is not a thought about one particular event.",
        "It gives a judgement, not an 'I should' instruction.",
        "",
        "No condition and outcome are joined.",
        "It is not a global statement about what the clerk is."
       ],
       "page": 51
      },
      {
       "id": "lb-level-09",
       "q": "A market vendor has a standing idea that applies to many tasks: 'If I try anything new, I will mess it up.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 3,
       "why": "A broad 'if..., then...' idea is a conditional assumption.",
       "whyNot": [
        "It covers many tasks, so it is not just a situation-specific thought.",
        "It does not say what she should do.",
        "It predicts a result rather than rating something as bad.",
        "",
        "It depends on a condition; the core belief beneath might be incompetence."
       ],
       "page": 36
      },
      {
       "id": "lb-level-10",
       "q": "A man rarely puts it into words, but he treats one idea about himself as plain truth in all areas of life: 'I am unlovable.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 4,
       "why": "It is a deep, global idea about the self that he takes as absolute truth.",
       "whyNot": [
        "It is not a quick thought tied to one situation.",
        "It is not a 'should' statement.",
        "It does not judge an act or event as bad.",
        "It has no conditional form.",
        ""
       ],
       "page": 30
      },
      {
       "id": "lb-level-11",
       "q": "While opening her electric bill, a mother of three thinks, 'It's really bad that I forgot to pay this.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 0,
       "why": "It is about this one bill at this moment, so it is an automatic thought, even though it sounds like a judgement.",
       "whyNot": [
        "",
        "There is no 'I should' standard stated.",
        "An attitude is broader, such as a view on forgetting things in general.",
        "There is no 'if..., then...' link.",
        "It is not a global idea about herself."
       ],
       "page": 294
      },
      {
       "id": "lb-level-12",
       "q": "Since a painful youth, a security guard has held a rigid, global idea that colours how he sees everyone: 'Other people will hurt me.' Which level is this?",
       "options": [
        "Automatic thought",
        "Rule",
        "Attitude",
        "Assumption",
        "Core belief"
       ],
       "answer": 4,
       "why": "Core beliefs can be global, rigid ideas about other people as well as the self.",
       "whyNot": [
        "It is not a passing thought about one person in one moment.",
        "It does not tell him what he should do.",
        "It describes people rather than rating something as bad to do.",
        "It is stated flatly, with no condition.",
        ""
       ],
       "page": 287
      }
     ]
    },
    {
     "id": "category",
     "title": "Which category?",
     "icon": "abc",
     "sub": "Helpless, unlovable or worthless?",
     "fixed": true,
     "items": [
      {
       "id": "lb-category-01",
       "q": "A tricycle driver says, 'I am powerless. Whatever happens to my family, I can't protect them.' Which category is this core belief?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 0,
       "why": "Being powerless and ineffective at protecting others or oneself points to helplessness.",
       "whyNot": [
        "",
        "He is not speaking about being loved or accepted.",
        "He does not describe himself as immoral or dangerous.",
        "His words already make the theme of ineffectiveness clear."
       ],
       "page": 33
      },
      {
       "id": "lb-category-02",
       "q": "A college student says, 'I have nothing to offer, so no one will want to stay close to me.' Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 1,
       "why": "The concern is that something lacking in her will keep others from loving or accepting her.",
       "whyNot": [
        "The focus is closeness to others, not getting things done.",
        "",
        "She is not saying she is immoral or harmful.",
        "She has already said what it means: others will not want her."
       ],
       "page": 33
      },
      {
       "id": "lb-category-03",
       "q": "A parish volunteer says, 'I'm a sinner, a bad person through and through.' She means she is morally bad. Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 2,
       "why": "Seeing oneself as an immoral sinner belongs to the worthless category.",
       "whyNot": [
        "Her concern is morality, not effectiveness.",
        "She is not talking about being unable to get or keep love.",
        "",
        "She has explained that she means morally bad."
       ],
       "page": 32
      },
      {
       "id": "lb-category-04",
       "q": "A fresh graduate who was not hired says, 'I'm not good enough.' Nothing more has been asked yet. Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 3,
       "why": "These words could concern achievement or being loved, so you need to find out what they mean to the client.",
       "whyNot": [
        "It could be helpless, but only if achievement is what is meant.",
        "It could be unlovable, but that has not been shown.",
        "Nothing so far points to immorality or harm.",
        ""
       ],
       "page": 286
      },
      {
       "id": "lb-category-05",
       "q": "A bank teller says, 'I'm worthless.' Asked what that means, he says, 'I never achieve enough to count.' Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 0,
       "why": "When 'worthless' means not achieving highly enough, it falls in the helpless category.",
       "whyNot": [
        "",
        "He does not mention love or closeness.",
        "The word 'worthless' alone does not decide it; his concern is achievement.",
        "He has already told you what he means."
       ],
       "page": 287
      },
      {
       "id": "lb-category-06",
       "q": "A widow says, 'I'm worthless.' She explains, 'Something in me means I can never keep anyone's love.' Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 1,
       "why": "Here 'worthless' means being unable to keep love because of something in herself, which is unlovable.",
       "whyNot": [
        "Her concern is not achievement.",
        "",
        "She does not mean she is immoral or toxic.",
        "Her explanation has made the meaning clear."
       ],
       "page": 287
      },
      {
       "id": "lb-category-07",
       "q": "A man recovering from a drinking problem says, 'I'm toxic. I only do harm to the people near me. I don't deserve to live.' Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 2,
       "why": "Being toxic, dangerous and undeserving of life is listed under worthlessness.",
       "whyNot": [
        "The theme is harm and badness, not failing at tasks.",
        "His focus is the harm he does, not whether he can be loved.",
        "",
        "His words show the concern is toxicity."
       ],
       "page": 33
      },
      {
       "id": "lb-category-08",
       "q": "An office worker says, 'I'm not good enough.' She has not said whether this is about her work or about people caring for her. Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 3,
       "why": "You first need the meaning: it may be about achievement or about being loved.",
       "whyNot": [
        "Choosing this would assume she means her work.",
        "Choosing this would assume she means relationships.",
        "She has said nothing about morality or harm.",
        ""
       ],
       "page": 286
      },
      {
       "id": "lb-category-09",
       "q": "A client cannot get his barangay officials or family to listen, and feels upset only with people. He means, 'I can't get what I need from anyone.' Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 0,
       "why": "Although it shows up with people, the meaning is powerlessness to get what he wants, which is helpless.",
       "whyNot": [
        "",
        "The setting is interpersonal, but he does not believe he cannot be loved.",
        "He does not see himself as immoral or harmful.",
        "He has given the meaning: he cannot get what he needs."
       ],
       "page": 293
      },
      {
       "id": "lb-category-10",
       "q": "A young man says, 'I am different from everyone, so they will never really accept me.' Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 1,
       "why": "Being different in a way that blocks acceptance by others is an unlovable belief.",
       "whyNot": [
        "It is not about getting things done or protecting himself.",
        "",
        "Being different is not being immoral or dangerous.",
        "He has linked it to acceptance, so the meaning is clear."
       ],
       "page": 33
      },
      {
       "id": "lb-category-11",
       "q": "A mother says, 'I am evil. I am a danger to my own children.' Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 2,
       "why": "Seeing oneself as evil and dangerous to others is a worthless belief.",
       "whyNot": [
        "She is not saying she is unable to cope or achieve.",
        "Her concern is being harmful, not being unloved.",
        "",
        "Evil and dangerous state the theme plainly."
       ],
       "page": 33
      },
      {
       "id": "lb-category-12",
       "q": "A call-centre trainee says, 'I'm worthless,' and then falls silent. Which category is this?",
       "options": [
        "Helpless",
        "Unlovable",
        "Worthless",
        "Not clear yet: ask what it means"
       ],
       "answer": 3,
       "why": "'Worthless' can mean helpless, unlovable or worthless, so you need to ask what it means.",
       "whyNot": [
        "It would be helpless only if she means low achievement.",
        "It would be unlovable only if she means she cannot keep love.",
        "The word alone does not show a concern about immorality or toxicity.",
        ""
       ],
       "page": 287
      }
     ]
    },
    {
     "id": "arrow",
     "title": "Downward arrow",
     "icon": "chevron",
     "sub": "Two clients, five steps each. Choose each next move.",
     "ordered": true,
     "note": "The technique can stir up strong feeling, so it is usually not used in the first few sessions.",
     "notePage": 292,
     "items": [
      {
       "id": "lb-arrow-01",
       "q": "You wonder about the belief beneath this. What is the best move now?",
       "ctx": "Session 2. A call-centre agent with depression is still learning the cognitive model.\nClient: 'My call scores dropped again. I'm so slow.' (She looks close to tears.)",
       "options": [
        "Use the downward arrow now, while her feelings are strong",
        "Note the theme privately and wait to use the technique",
        "Tell her now that she seems to believe she is incompetent",
        "Ask her to disprove that belief with evidence from her past"
       ],
       "answer": 1,
       "why": "The downward arrow is usually not used in the first few sessions; early on you may keep hypotheses to yourself.",
       "whyNot": [
        "It can raise negative emotion, so it is usually not used in the first few sessions.",
        "",
        "Sharing a hypothesis this early may make her feel unsafe.",
        "Evaluating a negative belief too early can make her feel misunderstood."
       ],
       "page": 292
      },
      {
       "id": "lb-arrow-02",
       "q": "Which is the best starting point for the downward arrow?",
       "ctx": "Session 2. A call-centre agent with depression is still learning the cognitive model.\nClient: 'My call scores dropped again. I'm so slow.' (She looks close to tears.)\n(Several weeks later. Thoughts about being slow and making mistakes keep coming up.)\nTherapist: 'Let's look for a place to start.'\nClient: 'Yesterday I thought, I'll never keep up. Also the canteen was noisy.'",
       "options": [
        "The noisy canteen, as it is the freshest thing she raised",
        "A core belief you choose from the list and read out to her",
        "Her most cheerful thought, as it will upset her the least",
        "'I'll never keep up', as its theme keeps coming back to her"
       ],
       "answer": 3,
       "why": "Start from an important automatic thought with a theme that recurs.",
       "whyNot": [
        "A passing complaint is not a key automatic thought.",
        "The technique starts from the client's own automatic thought.",
        "It does not carry the recurrent negative theme you want to trace.",
        ""
       ],
       "page": 292
      },
      {
       "id": "lb-arrow-03",
       "q": "What is the best next question?",
       "ctx": "Session 2. A call-centre agent with depression is still learning the cognitive model.\nClient: 'My call scores dropped again. I'm so slow.' (She looks close to tears.)\n(Several weeks later. Thoughts about being slow and making mistakes keep coming up.)\nTherapist: 'Let's look for a place to start.'\nClient: 'Yesterday I thought, I'll never keep up. Also the canteen was noisy.'\nTherapist: 'So the thought was, I'll never keep up.'\nClient: 'Yes.'",
       "options": [
        "'Suppose that were true. What would it mean about you?'",
        "'What is the evidence that you really cannot keep up?'",
        "'Who else in your team finds the calls hard to manage?'",
        "'What could you do differently on your next shift?'"
       ],
       "answer": 0,
       "why": "You ask the client to assume the thought is true and say what it means about her. You can note that you have not yet checked whether it is true.",
       "whyNot": [
        "",
        "That evaluates the thought; the arrow assumes it is true for now.",
        "It draws a comparison and does not ask for the meaning of the thought.",
        "That moves to problem solving and leaves the meaning unexplored."
       ],
       "page": 292
      },
      {
       "id": "lb-arrow-04",
       "q": "Her answer is another thought, not yet a belief about herself. What is the best next step?",
       "ctx": "Session 2. A call-centre agent with depression is still learning the cognitive model.\nClient: 'My call scores dropped again. I'm so slow.' (She looks close to tears.)\n(Several weeks later. Thoughts about being slow and making mistakes keep coming up.)\nTherapist: 'Let's look for a place to start.'\nClient: 'Yesterday I thought, I'll never keep up. Also the canteen was noisy.'\nTherapist: 'So the thought was, I'll never keep up.'\nClient: 'Yes.'\nTherapist: 'Suppose that were true. What would it mean about you?'\nClient: 'If I can't keep up, they'll think I shouldn't be there.'",
       "options": [
        "Stop here, since this is clearly her central core belief",
        "Test at once whether her team leader really thinks this",
        "Ask what it would say about her if they did think that",
        "Restate it as a rule and ask her to practise following it"
       ],
       "answer": 2,
       "why": "When the answer is another automatic thought or an intermediate belief, you can ask what this new idea means about her.",
       "whyNot": [
        "It is not yet a core belief about the self.",
        "Testing it now leaves the belief about the self unidentified.",
        "",
        "Making a rule of it would not reach the meaning about herself."
       ],
       "page": 292
      },
      {
       "id": "lb-arrow-05",
       "q": "What is the best next move?",
       "ctx": "Session 2. A call-centre agent with depression is still learning the cognitive model.\nClient: 'My call scores dropped again. I'm so slow.' (She looks close to tears.)\n(Several weeks later. Thoughts about being slow and making mistakes keep coming up.)\nTherapist: 'Let's look for a place to start.'\nClient: 'Yesterday I thought, I'll never keep up. Also the canteen was noisy.'\nTherapist: 'So the thought was, I'll never keep up.'\nClient: 'Yes.'\nTherapist: 'Suppose that were true. What would it mean about you?'\nClient: 'If I can't keep up, they'll think I shouldn't be there.'\nTherapist: 'And if they did think that, what would it say about you?'\nClient: 'That I'm incompetent. That's what I am.'",
       "options": [
        "Keep asking what that means until she names something worse",
        "Check whether this is her own word and what it covers for her",
        "Tell her firmly that the belief is false and ask her to drop it",
        "Start a role play right away to argue her out of the belief"
       ],
       "answer": 1,
       "why": "When you confirm a belief with a client, the book advises working out which category it falls into and which words the client herself uses.",
       "whyNot": [
        "She has now given a global belief about the self, which was the aim.",
        "",
        "Beliefs are examined together; a flat denial does not do that.",
        "Arguing her out of it is not how beliefs are examined; first be clear what the belief is."
       ],
       "page": 291
      },
      {
       "id": "lb-arrow-06",
       "q": "You want to reach the belief underneath. Where do you begin?",
       "ctx": "Later in treatment. A nurse has often had thoughts that others do not care about her.\nClient: 'When my batchmates ate out without me, I thought, they didn't even notice I was missing.'\nAlso today: 'I was late for one jeep.'",
       "options": [
        "With the late jeep, since it upset her least of all",
        "With a general talk about how friendships usually work",
        "With the thought that her batchmates did not notice her",
        "With advice that she invite her batchmates out next time"
       ],
       "answer": 2,
       "why": "Choose a key automatic thought whose theme keeps recurring, here others not caring.",
       "whyNot": [
        "A minor event with no recurring theme is a poor start.",
        "The technique starts from the client's own automatic thought.",
        "",
        "Advice comes before the meaning has been found."
       ],
       "page": 292
      },
      {
       "id": "lb-arrow-07",
       "q": "Her answer is a general attitude. What is the best follow-up?",
       "ctx": "Later in treatment. A nurse has often had thoughts that others do not care about her.\nClient: 'When my batchmates ate out without me, I thought, they didn't even notice I was missing.'\nAlso today: 'I was late for one jeep.'\nTherapist: 'Let's assume for now they truly did not notice. What's so bad about that?'\nClient: 'It's awful to be left out.'",
       "options": [
        "'If you are left out, what does that mean about you?'",
        "'Is it really awful? Let's list the reasons it is not.'",
        "'How often have your batchmates left you out this year?'",
        "'What do you think it means about your batchmates?'"
       ],
       "answer": 0,
       "why": "Questions such as 'What's so bad about...?' may bring an intermediate belief, so you then ask what it means about her.",
       "whyNot": [
        "",
        "That starts evaluating the attitude before the core belief is found.",
        "It gathers facts but does not ask what being left out says about her.",
        "The aim here is the belief about herself, not about them."
       ],
       "page": 292
      },
      {
       "id": "lb-arrow-08",
       "q": "She cannot put the belief into words. What may help?",
       "ctx": "Later in treatment. A nurse has often had thoughts that others do not care about her.\nClient: 'When my batchmates ate out without me, I thought, they didn't even notice I was missing.'\nAlso today: 'I was late for one jeep.'\nTherapist: 'Let's assume for now they truly did not notice. What's so bad about that?'\nClient: 'It's awful to be left out.'\nTherapist: 'If you are left out, what does that mean about you?'\nClient: 'I don't know. I just feel so hurt.'",
       "options": [
        "End the topic for good, as she has no belief to find",
        "Tell her the belief is surely that she is unlovable",
        "Repeat the same question firmly until she answers it",
        "Offer a tentative guess and ask whether it fits for her"
       ],
       "answer": 3,
       "why": "When a client has trouble, you can suggest a hypothesis for her to weigh, or show her a list of core beliefs.",
       "whyNot": [
        "Difficulty naming a belief does not show there is none.",
        "A hypothesis should be offered for her to check, not declared.",
        "The book gives other aids, such as a hypothesis or a list of beliefs.",
        ""
       ],
       "page": 293
      },
      {
       "id": "lb-arrow-09",
       "q": "How can you tell that you have now reached a core belief?",
       "ctx": "Later in treatment. A nurse has often had thoughts that others do not care about her.\nClient: 'When my batchmates ate out without me, I thought, they didn't even notice I was missing.'\nAlso today: 'I was late for one jeep.'\nTherapist: 'Let's assume for now they truly did not notice. What's so bad about that?'\nClient: 'It's awful to be left out.'\nTherapist: 'If you are left out, what does that mean about you?'\nClient: 'I don't know. I just feel so hurt.'\nTherapist: 'I wonder if it feels like you are somehow unlikeable?'\nClient: 'Yes. I'm unlikeable. That's just how I am, with everyone.'",
       "options": [
        "It was said with strong feeling during this session",
        "It is a broad, fixed idea about herself, not one event",
        "It begins with 'If' and predicts what will happen next",
        "It was first suggested by the therapist and not by her"
       ],
       "answer": 1,
       "why": "When clients are depressed, core beliefs tend to be global, rigid and overgeneralized. She says it applies to her with everyone.",
       "whyNot": [
        "Automatic thoughts and other beliefs can also carry strong feeling.",
        "",
        "That form marks a conditional assumption.",
        "Who first said it does not make it a core belief; her agreement still matters."
       ],
       "page": 35
      },
      {
       "id": "lb-arrow-10",
       "q": "What should you do next?",
       "ctx": "Later in treatment. A nurse has often had thoughts that others do not care about her.\nClient: 'When my batchmates ate out without me, I thought, they didn't even notice I was missing.'\nAlso today: 'I was late for one jeep.'\nTherapist: 'Let's assume for now they truly did not notice. What's so bad about that?'\nClient: 'It's awful to be left out.'\nTherapist: 'If you are left out, what does that mean about you?'\nClient: 'I don't know. I just feel so hurt.'\nTherapist: 'I wonder if it feels like you are somehow unlikeable?'\nClient: 'Yes. I'm unlikeable. That's just how I am, with everyone.'\nTherapist: 'So unlikeable is the word that fits for you.'\nClient: 'Yes, that is the word.'",
       "options": [
        "Begin changing it today, whatever time is left",
        "Drop it, because naming a belief is enough",
        "Run the arrow again until a second belief appears",
        "Judge together whether, and when, to work on it"
       ],
       "answer": 3,
       "why": "After identifying a belief, you decide whether it is worth time and whether the client is ready now.",
       "whyNot": [
        "You first weigh readiness, including time left in the session.",
        "A distressing, strongly held belief that blocks goals is usually worth work.",
        "There is no need to hunt for more once the key belief is identified.",
        ""
       ],
       "page": 295
      }
     ]
    },
    {
     "id": "now",
     "title": "Work on it now?",
     "icon": "clock",
     "sub": "Is the belief worth the time, and is today the day?",
     "items": [
      {
       "id": "lb-now-01",
       "q": "A teacher mildly believes she should fold laundry a certain way. It causes little distress and does not touch her goals. What do you do?",
       "options": [
        "Work on it first, since small beliefs are the easiest to change",
        "Explore its childhood origin before deciding anything else",
        "Leave it and spend your time on beliefs linked to her goals",
        "Set up a behavioural experiment to test it this coming week"
       ],
       "answer": 2,
       "why": "A belief is worth time when it brings marked distress or unhelpful behaviour, is held strongly and broadly, or blocks goals.",
       "whyNot": [
        "Ease of change is not a reason to spend session time on it.",
        "A minor belief does not call for that work.",
        "",
        "Testing is not justified for a belief with little effect."
       ],
       "page": 295
      },
      {
       "id": "lb-now-02",
       "q": "A college student strongly endorses two negative beliefs that block his return to class. One brings far more distress and avoidance. Which do you take up?",
       "options": [
        "The one linked to the much greater distress and avoidance",
        "The one that is weaker, so that he can have an early success",
        "Both together in full, so that neither one is left for later",
        "Neither, until each belief has faded by itself over time"
       ],
       "answer": 0,
       "why": "When more than one belief bears on an obstacle, you usually focus on the one with the greatest distress or unhelpful behaviour.",
       "whyNot": [
        "",
        "The usual focus is the belief with the most distress or dysfunction.",
        "The usual approach is to focus on one.",
        "Both block a goal, so waiting for them to fade is not advised."
       ],
       "page": 295
      },
      {
       "id": "lb-now-03",
       "q": "In session 2, a man with a long-standing, rigid belief says, 'I'm a failure, always have been.' What is the best course?",
       "options": [
        "Examine the evidence for this belief in full today",
        "First teach him to work with automatic thoughts",
        "Do an intellectual-emotional role play about it now",
        "Put the topic aside and never return to the belief"
       ],
       "answer": 1,
       "why": "With long-standing, rigid, overgeneralised beliefs you may wait until mid-treatment and first build skills with automatic thoughts.",
       "whyNot": [
        "Early evaluation of a core belief may have little effect.",
        "",
        "That is usually tried after other techniques, not at the start.",
        "You delay direct work; you do not abandon it."
       ],
       "page": 296
      },
      {
       "id": "lb-now-04",
       "q": "A nurse is ready to look at her belief 'I'm incompetent', but only three minutes remain in the session. What do you do?",
       "options": [
        "Press on quickly and try to finish the whole belief today",
        "Run past the session end until the belief has fully changed",
        "Tell her the belief is untrue and close the session there",
        "Hold it for a session that has enough time to make headway"
       ],
       "answer": 3,
       "why": "One thing to check is whether today's session has time for at least a little progress.",
       "whyNot": [
        "There may not be time to make even a little progress.",
        "Core beliefs usually change with work over time.",
        "A flat statement is not an evaluation of the belief.",
        ""
       ],
       "page": 296
      },
      {
       "id": "lb-now-05",
       "q": "A vendor treats every thought as plain fact and does not yet accept that checking ideas can help. Should you evaluate his core belief now?",
       "options": [
        "Yes, since a belief held as fact is the most urgent",
        "Yes, but argue harder until he agrees that it is false",
        "Not yet; first help him to see that thoughts are ideas",
        "No, and core beliefs should not be raised with him at all"
       ],
       "answer": 2,
       "why": "Readiness includes seeing that cognitions are ideas, not necessarily truths, and that responding to them can help.",
       "whyNot": [
        "Urgency does not replace readiness to evaluate it.",
        "Pushing him does not make him able to weigh it.",
        "",
        "He may become ready later, so it is not ruled out."
       ],
       "page": 296
      },
      {
       "id": "lb-now-06",
       "q": "A new client says, 'You don't really understand what I am like.' He has a painful negative core belief. What comes first?",
       "options": [
        "Strengthen his trust and sense of being understood first",
        "Evaluate the belief now to show him that you understand",
        "Use the downward arrow repeatedly to prove your insight",
        "Show him the list of core beliefs and have him pick one"
       ],
       "answer": 0,
       "why": "Before working on the belief, the relationship should be strong enough for him to trust you and feel understood.",
       "whyNot": [
        "",
        "Early evaluation can make him feel more misunderstood.",
        "This can raise strong emotion while trust is weak.",
        "Naming a belief does not build the trust that is missing."
       ],
       "page": 296
      },
      {
       "id": "lb-now-07",
       "q": "Mid-treatment, a client sees beliefs as ideas, can cope with the distress, can be fairly objective and trusts you. There is time today. The belief blocks her goal. What now?",
       "options": [
        "Wait until the final session, when she will be strongest",
        "Keep to automatic thoughts only for the rest of therapy",
        "Start without telling her, so that she does not get tense",
        "Agree together to start working on that belief today"
       ],
       "answer": 3,
       "why": "The readiness questions are met, and you aim to work on a negative core belief as early as possible, with her agreement.",
       "whyNot": [
        "Direct work should start as early as is workable.",
        "She is ready, so the belief itself can be addressed.",
        "The decision to work on it is made collaboratively.",
        ""
       ],
       "page": 296
      },
      {
       "id": "lb-now-08",
       "q": "Early in treatment, a man is not ready to examine 'I'm helpless' directly. What can you usefully do with beliefs now?",
       "options": [
        "Leave all beliefs alone until the middle of treatment",
        "Build up his positive beliefs, directly and indirectly",
        "Challenge the negative belief head-on at each meeting",
        "Have him list proof that he is helpless as homework"
       ],
       "answer": 1,
       "why": "Positive core beliefs are usually strengthened early, while direct evaluation of negative ones tends to wait.",
       "whyNot": [
        "Work on positive beliefs usually starts early.",
        "",
        "Evaluating a negative belief too early can leave him feeling misunderstood.",
        "Collecting support for the negative belief may strengthen it."
       ],
       "page": 288
      }
     ]
    }
   ]
  }
 ],
 "studio": {
  "slots": {
   "problem": [
    {
     "id": "history",
     "label": "Life history and precipitants",
     "ask": "Which experiences helped the core belief form and keep going? What set off this episode?"
    },
    {
     "id": "core",
     "label": "Core belief",
     "ask": "The most central unhelpful idea about the self, others or the world."
    },
    {
     "id": "inter",
     "label": "Intermediate beliefs",
     "ask": "Rules, attitudes and assumptions that help the client live with the core belief."
    },
    {
     "id": "coping",
     "label": "Coping strategies",
     "ask": "Unhelpful patterns of behaviour linked to those beliefs."
    },
    {
     "id": "situation",
     "label": "Situation",
     "ask": "What was the problem situation?"
    },
    {
     "id": "thought",
     "label": "Automatic thought",
     "ask": "What went through the client’s mind?"
    },
    {
     "id": "meaning",
     "label": "Meaning of the thought",
     "ask": "What did the thought mean to the client?"
    },
    {
     "id": "emotion",
     "label": "Emotion",
     "ask": "Which emotion went with the thought?"
    },
    {
     "id": "behaviour",
     "label": "Behaviour",
     "ask": "What did the client do then?"
    }
   ],
   "strengths": [
    {
     "id": "history",
     "label": "Life history, strengths and resources",
     "ask": "Which experiences built the adaptive beliefs? What skills, qualities, relationships and resources does the client have?"
    },
    {
     "id": "core",
     "label": "Adaptive core beliefs",
     "ask": "The client’s most central helpful ideas: about the self, other people and the world."
    },
    {
     "id": "inter",
     "label": "Adaptive intermediate beliefs",
     "ask": "Helpful rules, attitudes, assumptions and values."
    },
    {
     "id": "coping",
     "label": "Adaptive patterns of behaviour",
     "ask": "Helpful coping strategies and behaviours."
    },
    {
     "id": "situation",
     "label": "Situation",
     "ask": "What was the situation?"
    },
    {
     "id": "thought",
     "label": "Automatic thought",
     "ask": "What went through the client’s mind?"
    },
    {
     "id": "emotion",
     "label": "Emotion",
     "ask": "Which emotion went with the thought?"
    },
    {
     "id": "behaviour",
     "label": "Behaviour",
     "ask": "What did the client do that helped?"
    }
   ]
  },
  "cases": [
   {
    "id": "abe-p",
    "who": "Abe, the book’s client",
    "kind": "problem",
    "title": "Abe: problem-based",
    "sub": "17 pieces. The traditional diagram, during his depression.",
    "intro": "Abe is 55 and has been severely depressed for over two years, after serious difficulties at work and in his marriage.\nThese pieces come from his problem-based diagram. Put each one in its box.",
    "source": "Abe’s diagram is Figure 3.7 in the book.",
    "page": 48,
    "pieces": [
     {
      "id": "ls-abep-01",
      "text": "His father left the family when Abe was 11, and Abe never saw him again.",
      "slot": "history",
      "why": "Early experiences that may have helped a core belief form and persist go in the top box.",
      "page": 48
     },
     {
      "id": "ls-abep-02",
      "text": "His mother was overburdened, and very critical when he could not meet standards that were unrealistic.",
      "slot": "history",
      "why": "Early experiences that may have helped a core belief form and persist go in the top box.",
      "page": 48
     },
     {
      "id": "ls-abep-03",
      "text": "Before this episode he struggled at work, lost his job and went through a divorce.",
      "slot": "history",
      "why": "What set off the current disorder is written with the life history, in the top box.",
      "page": 48
     },
     {
      "id": "ls-abep-04",
      "text": "“I’m incompetent, a failure.”",
      "slot": "core",
      "why": "He means it about himself as a whole person, not about one situation, so it is a core belief.",
      "page": 51
     },
     {
      "id": "ls-abep-05",
      "text": "“If I stay away from challenges I’ll be okay. If I try hard things, I’ll fail.”",
      "slot": "inter",
      "why": "A conditional assumption. Assumptions often link a coping strategy to the core belief.",
      "page": 51
     },
     {
      "id": "ls-abep-06",
      "text": "“Asking for help would show everyone that I’m incompetent.”",
      "slot": "inter",
      "why": "Another assumption: it explains why he avoids asking for help.",
      "page": 48
     },
     {
      "id": "ls-abep-07",
      "text": "Stays away from challenges and does not ask for help.",
      "slot": "coping",
      "why": "Coping strategies are patterns of behaviour linked to the intermediate beliefs. Most are ordinary behaviours that are overused.",
      "page": 52
     },
     {
      "id": "ls-abep-08",
      "text": "Thinking about his bills.",
      "slot": "situation",
      "why": "Pick typical current situations in which the client became upset or acted unhelpfully.",
      "page": 50,
      "sit": 1
     },
     {
      "id": "ls-abep-09",
      "text": "“What if I run out of money?”",
      "slot": "thought",
      "why": "These are the words that went through the client’s mind in that situation.",
      "page": 48,
      "sit": 1
     },
     {
      "id": "ls-abep-10",
      "text": "To Abe, the thought about money means: “I’m a failure.”",
      "slot": "meaning",
      "why": "The meaning of an automatic thought should connect logically with one of the client’s core beliefs.",
      "page": 51,
      "sit": 1
     },
     {
      "id": "ls-abep-11",
      "text": "He feels anxious.",
      "slot": "emotion",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 48,
      "sit": 1
     },
     {
      "id": "ls-abep-12",
      "text": "Stays on the couch and goes over his failures in his mind.",
      "slot": "behaviour",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 48,
      "sit": 1
     },
     {
      "id": "ls-abep-13",
      "text": "A memory of his boss criticizing him.",
      "slot": "situation",
      "why": "A memory can be the situation. Pick typical current situations in which the client became upset or acted unhelpfully.",
      "page": 48,
      "sit": 2
     },
     {
      "id": "ls-abep-14",
      "text": "“I should have tried harder.”",
      "slot": "thought",
      "why": "These are the words that went through the client’s mind in that situation.",
      "page": 48,
      "sit": 2
     },
     {
      "id": "ls-abep-15",
      "text": "To Abe, not having tried harder means he is a failure as a person.",
      "slot": "meaning",
      "why": "The meaning of an automatic thought should connect logically with one of the client’s core beliefs.",
      "page": 51,
      "sit": 2
     },
     {
      "id": "ls-abep-16",
      "text": "He feels sad.",
      "slot": "emotion",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 48,
      "sit": 2
     },
     {
      "id": "ls-abep-17",
      "text": "Dwells on how he failed.",
      "slot": "behaviour",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 48,
      "sit": 2
     }
    ],
    "after": "Regard a diagram as unfinished. You keep refining it as new information comes in, until treatment ends.",
    "afterPage": 52
   },
   {
    "id": "abe-s",
    "who": "Abe, the book’s client",
    "kind": "strengths",
    "title": "Abe: strengths-based",
    "sub": "14 pieces. Who he was before the depression.",
    "intro": "The same man, seen through his strengths. Most clients give mainly negative information at the start, so you have to ask for the positive.\nThese boxes describe Abe before his current difficulties.",
    "source": "Abe’s strengths-based diagram is Figure 3.4 in the book.",
    "page": "44–45",
    "pieces": [
     {
      "id": "ls-abes-01",
      "text": "People called him “a good kid”, and he had some good times with family, an uncle and his coaches.",
      "slot": "history",
      "why": "The top box of the strengths-based diagram holds accomplishments, strengths, personal qualities and resources from before the current difficulties.",
      "page": 45
     },
     {
      "id": "ls-abes-02",
      "text": "A strong work record, many skills with people, reliable, and a good problem-solver.",
      "slot": "history",
      "why": "The top box of the strengths-based diagram holds accomplishments, strengths, personal qualities and resources from before the current difficulties.",
      "page": 45
     },
     {
      "id": "ls-abes-03",
      "text": "Often sees his children and grandchildren and is close to them.",
      "slot": "history",
      "why": "Positive relationships count as resources, so they go in the top box.",
      "page": 46
     },
     {
      "id": "ls-abes-04",
      "text": "“I’m responsible, competent and likeable. I can cope if bad things happen.”",
      "slot": "core",
      "why": "Central, helpful ideas about himself from before he became depressed.",
      "page": 45
     },
     {
      "id": "ls-abes-05",
      "text": "“It’s important to work hard and to keep my commitments.”",
      "slot": "inter",
      "why": "An adaptive attitude that reflects his values.",
      "page": 45
     },
     {
      "id": "ls-abes-06",
      "text": "“If I keep at a hard task, I’ll probably succeed.”",
      "slot": "inter",
      "why": "An adaptive assumption, in “if…, then…” form.",
      "page": 45
     },
     {
      "id": "ls-abes-07",
      "text": "Sets high standards, works hard, solves problems himself and is considerate to others.",
      "slot": "coping",
      "why": "Helpful patterns of behaviour that go with his adaptive beliefs.",
      "page": 45
     },
     {
      "id": "ls-abes-08",
      "text": "Thinking about meeting his friends for breakfast.",
      "slot": "situation",
      "why": "For this diagram, choose situations in which the client thought and acted adaptively.",
      "page": 46,
      "sit": 1
     },
     {
      "id": "ls-abes-09",
      "text": "“I’m worn out, but I don’t want to let them down.”",
      "slot": "thought",
      "why": "An adaptive automatic thought in that situation.",
      "page": 45,
      "sit": 1
     },
     {
      "id": "ls-abes-10",
      "text": "His mood stays neutral.",
      "slot": "emotion",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 45,
      "sit": 1
     },
     {
      "id": "ls-abes-11",
      "text": "Goes to the breakfast.",
      "slot": "behaviour",
      "why": "What he did that was helpful.",
      "page": 45,
      "sit": 1
     },
     {
      "id": "ls-abes-12",
      "text": "Working on a neighbour’s car.",
      "slot": "situation",
      "why": "For this diagram, choose situations in which the client thought and acted adaptively.",
      "page": 46,
      "sit": 2
     },
     {
      "id": "ls-abes-13",
      "text": "“I’m not sure I can get it running.”",
      "slot": "thought",
      "why": "A realistic thought that did not stop him.",
      "page": 45,
      "sit": 2
     },
     {
      "id": "ls-abes-14",
      "text": "Keeps trying.",
      "slot": "behaviour",
      "why": "What he did that was helpful.",
      "page": 45,
      "sit": 2
     }
    ],
    "after": "This diagram is too complex to show to many clients. If you do use it with a client, start from a blank copy and fill it in together.",
    "afterPage": 46
   },
   {
    "id": "liza-p",
    "who": "Liza, a practice client (made up)",
    "kind": "problem",
    "title": "Liza: problem-based",
    "sub": "11 pieces. Decide which ones still need a “?”.",
    "intro": "Liza is 29 and teaches Grade 4. For two months her mood has been low, and she has called in sick on days when her class was to be observed. This is session 3.\nSome pieces are her own words. Others are your working ideas. Under each piece you can see where it came from.",
    "pieces": [
     {
      "id": "ls-lizap-01",
      "text": "Her older sister was the honour student, and Liza remembers her parents asking why she could not be more like her.",
      "slot": "history",
      "why": "A sense of not measuring up to a sibling is one of the subtler early experiences that can matter.",
      "page": 51,
      "src": "Liza told you this.",
      "guess": false
     },
     {
      "id": "ls-lizap-02",
      "text": "Two months ago a parent complained about her to the principal.",
      "slot": "history",
      "why": "What set off the current episode is written with the life history, in the top box.",
      "page": 48,
      "src": "Liza told you this.",
      "guess": false
     },
     {
      "id": "ls-lizap-03",
      "text": "“I’m not good enough.”",
      "slot": "core",
      "why": "A global idea about herself, in her own words. You would still ask what “not good enough” means to her (p. 286).",
      "page": 51,
      "src": "Liza’s own words, said in two sessions, about herself in general.",
      "guess": false
     },
     {
      "id": "ls-lizap-04",
      "text": "“I should never make a mistake in front of others.”",
      "slot": "inter",
      "why": "An “I should” or “I shouldn’t” statement of this kind is a rule.",
      "page": 51,
      "src": "Liza said this when you asked about her rule for teaching.",
      "guess": false
     },
     {
      "id": "ls-lizap-05",
      "text": "“If nobody observes me, nobody will find out how weak a teacher I am.”",
      "slot": "inter",
      "why": "An assumption links the coping strategy to the core belief. You inferred it, so it carries a “?” until she confirms it.",
      "page": 52,
      "src": "Your own inference. You have not checked it with her yet.",
      "guess": true
     },
     {
      "id": "ls-lizap-06",
      "text": "Calls in sick on observation days and prepares lessons late into the night.",
      "slot": "coping",
      "why": "Patterns of behaviour linked to her intermediate beliefs. The trouble is rigid overuse, not the behaviour as such.",
      "page": 52,
      "src": "Liza described both.",
      "guess": false
     },
     {
      "id": "ls-lizap-07",
      "text": "The principal announces a class observation for Friday.",
      "slot": "situation",
      "why": "Pick typical current situations in which the client became upset or acted unhelpfully.",
      "page": 50,
      "sit": 1,
      "src": "Liza told you this.",
      "guess": false
     },
     {
      "id": "ls-lizap-08",
      "text": "“She will see that I can’t control the class.”",
      "slot": "thought",
      "why": "These are the words that went through the client’s mind in that situation.",
      "page": 50,
      "sit": 1,
      "src": "Liza’s words.",
      "guess": false
     },
     {
      "id": "ls-lizap-09",
      "text": "It would mean that she is not good enough as a teacher.",
      "slot": "meaning",
      "why": "Early in treatment you may hold back from asking for the meaning, because that can be very upsetting. You can write your hypothesis with a “?” and confirm it later.",
      "page": 50,
      "sit": 1,
      "src": "Your hypothesis. It is early in treatment and you have not asked her for the meaning.",
      "guess": true
     },
     {
      "id": "ls-lizap-10",
      "text": "She feels anxious.",
      "slot": "emotion",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 50,
      "sit": 1,
      "src": "Liza named the feeling.",
      "guess": false
     },
     {
      "id": "ls-lizap-11",
      "text": "Messages the school to say that she is sick.",
      "slot": "behaviour",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 50,
      "sit": 1,
      "src": "Liza told you this.",
      "guess": false
     }
    ],
    "after": "Two entries are still your guesses. Check them with Liza at later sessions, and ask whether each one rings true.",
    "afterPage": "50–52"
   },
   {
    "id": "liza-s",
    "who": "Liza, a practice client (made up)",
    "kind": "strengths",
    "title": "Liza: strengths-based",
    "sub": "8 pieces. What worked before this year.",
    "intro": "The same teacher, seen through what has gone well. The boxes describe her before the current difficulties.",
    "pieces": [
     {
      "id": "ls-lizas-01",
      "text": "Finished her degree while working weekends at her aunt’s store.",
      "slot": "history",
      "why": "Asking about the best period of a client’s life, at the evaluation, gives material for the top box.",
      "page": 44,
      "src": "Liza told you this when you asked about the best period of her life.",
      "guess": false
     },
     {
      "id": "ls-lizas-02",
      "text": "Close to two co-teachers and to her grandmother.",
      "slot": "history",
      "why": "Positive relationships are resources, so they go in the top box.",
      "page": 46,
      "src": "Liza told you this.",
      "guess": false
     },
     {
      "id": "ls-lizas-03",
      "text": "“I can learn what I need to. People can count on me.”",
      "slot": "core",
      "why": "Central, helpful ideas about herself from before the current difficulties.",
      "page": 46,
      "src": "Her words for how she saw herself before this year.",
      "guess": false
     },
     {
      "id": "ls-lizas-04",
      "text": "“If I prepare well, things usually go fine.”",
      "slot": "inter",
      "why": "An adaptive assumption. You inferred it, so it carries a “?” until she confirms it.",
      "page": 52,
      "src": "Your own inference from how she describes her first two years of teaching. Not yet checked.",
      "guess": true
     },
     {
      "id": "ls-lizas-05",
      "text": "Asks a senior teacher for advice and plans lessons a week ahead.",
      "slot": "coping",
      "why": "Helpful coping strategies and behaviours.",
      "page": 46,
      "src": "Liza described this.",
      "guess": false
     },
     {
      "id": "ls-lizas-06",
      "text": "Last year, a pupil’s mother asked to talk after class.",
      "slot": "situation",
      "why": "You can choose situations from before the illness in which the client thought and acted adaptively.",
      "page": 46,
      "sit": 1,
      "src": "Liza told you this.",
      "guess": false
     },
     {
      "id": "ls-lizas-07",
      "text": "“I’ll listen first and see what she needs.”",
      "slot": "thought",
      "why": "An adaptive automatic thought in that situation.",
      "page": 46,
      "sit": 1,
      "src": "Liza’s words.",
      "guess": false
     },
     {
      "id": "ls-lizas-08",
      "text": "Stayed, listened and agreed on a plan with the mother.",
      "slot": "behaviour",
      "why": "What she did that was helpful.",
      "page": 46,
      "sit": 1,
      "src": "Liza told you this.",
      "guess": false
     }
    ],
    "after": "Keep looking for positive information that a client overlooks or discounts.",
    "afterPage": 44
   },
   {
    "id": "dante-p",
    "who": "Dante, a practice client (made up)",
    "kind": "problem",
    "title": "Dante: problem-based",
    "sub": "12 pieces. Decide which ones still need a “?”.",
    "intro": "Dante is 41. His contract abroad was cut short, and he now drives for a delivery service. His wife says he has pulled away from the family. You are in the middle part of treatment.\nUnder each piece you can see where it came from.",
    "pieces": [
     {
      "id": "ls-dantep-01",
      "text": "As a child he was passed between relatives while his parents worked in another province.",
      "slot": "history",
      "why": "Early experiences that may have helped a core belief form and persist go in the top box.",
      "page": 51,
      "src": "Dante told you this.",
      "guess": false
     },
     {
      "id": "ls-dantep-02",
      "text": "As a boy he felt that his cousins were favoured over him.",
      "slot": "history",
      "why": "A perception of being less favoured can matter, whether or not it was accurate. You inferred it, so it carries a “?” until he confirms it.",
      "page": 51,
      "src": "Your guess from the way he talks about his cousins. He has not said it.",
      "guess": true
     },
     {
      "id": "ls-dantep-03",
      "text": "His contract abroad ended early, and he came home with less money than the family expected.",
      "slot": "history",
      "why": "What set off the current episode is written with the life history, in the top box.",
      "page": 48,
      "src": "Dante told you this.",
      "guess": false
     },
     {
      "id": "ls-dantep-04",
      "text": "“I’m a burden. Nobody really wants me around.”",
      "slot": "core",
      "why": "A global, rigid idea about himself that he has held across situations.",
      "page": 51,
      "src": "Dante’s words. He says he has felt this for most of his life.",
      "guess": false
     },
     {
      "id": "ls-dantep-05",
      "text": "“It’s bad to need anything from other people.”",
      "slot": "inter",
      "why": "A general “It’s bad to…” judgement is an attitude.",
      "page": 51,
      "src": "Dante’s words when you asked what he thinks about asking for help.",
      "guess": false
     },
     {
      "id": "ls-dantep-06",
      "text": "“If I keep to myself, they can’t get tired of me.”",
      "slot": "inter",
      "why": "An assumption links the coping strategy to the core belief. You inferred it, so it carries a “?” until he confirms it.",
      "page": 52,
      "src": "Your own inference from his pattern. Not yet checked with him.",
      "guess": true
     },
     {
      "id": "ls-dantep-07",
      "text": "Eats alone, stays out driving late and turns down invitations.",
      "slot": "coping",
      "why": "Patterns of behaviour linked to his intermediate beliefs.",
      "page": 52,
      "src": "Dante described all three.",
      "guess": false
     },
     {
      "id": "ls-dantep-08",
      "text": "He comes home and hears his wife and children laughing at dinner.",
      "slot": "situation",
      "why": "Pick typical current situations in which the client became upset or acted unhelpfully.",
      "page": 50,
      "sit": 1,
      "src": "Dante told you this.",
      "guess": false
     },
     {
      "id": "ls-dantep-09",
      "text": "“They are happier when I’m not here.”",
      "slot": "thought",
      "why": "These are the words that went through the client’s mind in that situation.",
      "page": 50,
      "sit": 1,
      "src": "Dante’s words.",
      "guess": false
     },
     {
      "id": "ls-dantep-10",
      "text": "To him it means that he is unwanted.",
      "slot": "meaning",
      "why": "Later in treatment you can ask for the meaning directly, using the downward arrow. He confirmed it, so it needs no “?”.",
      "page": 51,
      "sit": 1,
      "src": "Later in treatment you asked him what the thought meant about him, and he said this.",
      "guess": false
     },
     {
      "id": "ls-dantep-11",
      "text": "He feels sad.",
      "slot": "emotion",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 50,
      "sit": 1,
      "src": "Dante named the feeling.",
      "guess": false
     },
     {
      "id": "ls-dantep-12",
      "text": "Takes his plate outside.",
      "slot": "behaviour",
      "why": "This is the reaction that followed the automatic thought.",
      "page": 50,
      "sit": 1,
      "src": "Dante told you this.",
      "guess": false
     }
    ],
    "after": "Two entries are still your guesses. When you offer a hypothesis, do it tentatively and ask whether it rings true.",
    "afterPage": 52
   },
   {
    "id": "dante-s",
    "who": "Dante, a practice client (made up)",
    "kind": "strengths",
    "title": "Dante: strengths-based",
    "sub": "9 pieces. What he has always been good at.",
    "intro": "The same man, seen through his strengths and resources.",
    "pieces": [
     {
      "id": "ls-dantes-01",
      "text": "Put two younger siblings through school.",
      "slot": "history",
      "why": "The top box of the strengths-based diagram holds accomplishments, strengths, personal qualities and resources from before the current difficulties.",
      "page": 46,
      "src": "Dante told you this.",
      "guess": false
     },
     {
      "id": "ls-dantes-02",
      "text": "A skilled mechanic. Neighbours still bring him engines to fix.",
      "slot": "history",
      "why": "Skills and resources go in the top box.",
      "page": 46,
      "src": "Dante told you this.",
      "guess": false
     },
     {
      "id": "ls-dantes-03",
      "text": "“I’m useful, and I look after my own.”",
      "slot": "core",
      "why": "Central, helpful ideas about himself from before the current difficulties.",
      "page": 46,
      "src": "His words for how he saw himself before he came home.",
      "guess": false
     },
     {
      "id": "ls-dantes-04",
      "text": "“Family comes first, and I keep my word.”",
      "slot": "inter",
      "why": "Values and rules belong with the adaptive intermediate beliefs.",
      "page": 46,
      "src": "Dante’s words.",
      "guess": false
     },
     {
      "id": "ls-dantes-05",
      "text": "Shows up, fixes what is broken and saves a little each month.",
      "slot": "coping",
      "why": "Helpful coping strategies and behaviours.",
      "page": 46,
      "src": "Dante told you this.",
      "guess": false
     },
     {
      "id": "ls-dantes-06",
      "text": "Last month, a neighbour’s motorcycle would not start.",
      "slot": "situation",
      "why": "Choose situations in which the client thought and acted adaptively.",
      "page": 46,
      "sit": 1,
      "src": "Dante told you this.",
      "guess": false
     },
     {
      "id": "ls-dantes-07",
      "text": "“Let me look at it. I can probably sort this out.”",
      "slot": "thought",
      "why": "An adaptive automatic thought in that situation.",
      "page": 46,
      "sit": 1,
      "src": "Dante’s words.",
      "guess": false
     },
     {
      "id": "ls-dantes-08",
      "text": "Calm, and a little pleased.",
      "slot": "emotion",
      "why": "Hypotheses stay tentative until the client confirms them. You inferred it, so it carries a “?” until he confirms it.",
      "page": 52,
      "sit": 1,
      "src": "Your reading of his face as he told the story. He did not name a feeling.",
      "guess": true
     },
     {
      "id": "ls-dantes-09",
      "text": "Worked on it for an hour until it ran.",
      "slot": "behaviour",
      "why": "What he did that was helpful.",
      "page": 46,
      "sit": 1,
      "src": "Dante told you this.",
      "guess": false
     }
    ],
    "after": "Keep looking for positive information that a client overlooks or discounts.",
    "afterPage": 44
   }
  ]
 }
};
