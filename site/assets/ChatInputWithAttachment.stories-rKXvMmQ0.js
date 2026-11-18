import{j as t,a0 as v,r}from"./iframe-DtSphGVc.js";/* empty css                      */import{C as x}from"./ChatInputWithAttachment-BlBcKGLm.js";import{B as A}from"./button-fZ8R-AvC.js";import{F as _}from"./file-text-Cb9p1QMF.js";import{I as T}from"./image-jAJeSdNJ.js";import"./preload-helper-PPVm8Dsz.js";import"./AIComposer-C4vLsv_b.js";import"./sheet-XDjP6Zxs.js";import"./overlay-dialog-C1iZUqKV.js";import"./use-mobile-1tRm5BE4.js";import"./message-square-Ch9vIuZD.js";import"./chevron-right-BQGQi5Mt.js";import"./layers-DWDYP9TM.js";import"./prompt-input-Ppo2LqLj.js";import"./textarea-BpsJnVJj.js";import"./file-upload-DLZInfkA.js";import"./composed-typography-C2xltl5H.js";import"./arrow-up-right-6z7sDYWT.js";import"./sparkles-CQT1l3Kh.js";import"./square-BJ5BMcfW.js";import"./loader-circle-CKvt71yS.js";import"./arrow-up-4Y74wRAZ.js";import"./book-open-CX5GgdvW.js";import"./book-DZpU9TdD.js";import"./plus-B8P7xvWe.js";import"./TiptapPromptInputTextarea-CqLyHAoy.js";import"./index-tNC2NjUP.js";import"./index-BoWiSGFL.js";import"./index.module-DhLSCc3a.js";import"./use-paginated-api-CETwpK4W.js";import"./request-BGgcyMbJ.js";import"./trackPosthogEvent-CIJM7kpD.js";import"./jsonApiHandler-CZOkjcJ4.js";import"./SearchByConfig-mLaapiok.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BkBfXY4I.js";import"./FormulaMentionInlineChip-tcdvj9Cf.js";import"./dialog-BC8ikXUj.js";import"./badge-DMHfI2ir.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./skeleton-DVv_kbQS.js";import"./use-api-BdUxMEe8.js";import"./package-x-6lm1OMOy.js";import"./ChatUploadConflictDialog-Sz-8OQfs.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-C3pWSuIW.js";import"./aiAssistant.selectors-Ds7J7NY4.js";import"./sliders-horizontal-BwtY0hj6.js";import"./corner-down-right-cJFuF42Q.js";import"./globe-BAnkm5Dz.js";import"./file-IN3d2ymw.js";import"./file-spreadsheet-DP-fmsHI.js";import"./presentation-KNte3Apo.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-C0zEWomG.js";import"./Indicator-Bp04mC6S.js";function i(n){const[e,a]=r.useState([]),s=n.externalAttachedContent??e;return t.jsx(x,{...n,externalAttachedContent:s,upload:{startUpload:()=>{},cancelUpload:()=>{},getAttachments:()=>s,setAttachments:n.onAttachedContentChange??a,linkPickedDocuments:()=>{},attachExistingDocument:()=>"abandoned",keepBothDocuments:()=>Promise.resolve("no_free_name")}})}const Pt={title:"Product examples/AiAssistant/ChatInputWithAttachment",id:"aiassistant-chatinputwithattachment",component:i,parameters:{layout:"centered",store:{preloadedState:{aiAssistant:{assistantScope:v.enum.recipe_formulation_advisor}}}},tags:["autodocs"],decorators:[n=>t.jsx("div",{className:"pf-story-ai-assistant-chat-input-with-attachment-composer-frame",children:t.jsx(n,{})})],argTypes:{placeholder:{control:"text",description:"Placeholder text for the input"},isLoading:{control:"boolean",description:"Loading state of the input"},disabled:{control:"boolean",description:"Whether the input is disabled"}}},c={args:{placeholder:"Type a message or drop files..."}},m={args:{placeholder:"Ask me anything about your formula..."}},p={args:{placeholder:"Processing your request...",isLoading:!0}},u={args:{placeholder:"Chat is disabled",disabled:!0}},l={render:function(){const[e,a]=r.useState("How can I reduce the sugar content in my chocolate bar?");return t.jsx(i,{value:e,onValueChange:a,placeholder:"Type a message..."})}},d={render:function(){const[e,a]=r.useState(""),[s,o]=r.useState([{id:"1",type:"ingredient",attributes:{name:"Dark Chocolate.pdf"}},{id:"2",type:"formula",attributes:{name:"Formula v2.3"}}]);return t.jsx(i,{value:e,onValueChange:a,externalAttachedContent:s,onAttachedContentChange:o,placeholder:"Type a message with attachments..."})}},h={render:function(){const[e,a]=r.useState("Please review these files"),[s,o]=r.useState([{id:"1",type:"ingredient",attributes:{name:"Cocoa_Powder_Specs.pdf"}},{id:"2",type:"ingredient",attributes:{name:"Sugar_Analysis.pdf"}},{id:"3",type:"formula",attributes:{name:"Original_Formula_v1.0"}},{id:"4",type:"ingredient",attributes:{name:"Milk_Powder_Certificate.pdf"}},{id:"5",type:"formula",attributes:{name:"Test_Batch_Results"}}]);return t.jsx(i,{value:e,onValueChange:a,externalAttachedContent:s,onAttachedContentChange:o,placeholder:"Type a message..."})}},g={args:{placeholder:"Type a message...",leftActions:t.jsxs("div",{className:"pf-story-ai-assistant-chat-input-with-attachment-actions",children:[t.jsx(A,{size:"icon",variant:"ghost",className:"pf-story-ai-assistant-chat-input-with-attachment-action-icon",children:t.jsx(_,{className:"pf-story-icon"})}),t.jsx(A,{size:"icon",variant:"ghost",className:"pf-story-ai-assistant-chat-input-with-attachment-action-icon",children:t.jsx(T,{className:"pf-story-icon"})})]})}},f={args:{placeholder:"Type a message...",rightActions:t.jsx(A,{size:"sm",variant:"default",children:"Send & Close"})}},y={render:function(){const[e,a]=r.useState(""),[s,o]=r.useState([]),[S,C]=r.useState(!1),b=()=>{C(!0),setTimeout(()=>{console.log("Submitted:",{value:e,attachments:s}),a(""),o([]),C(!1)},2e3)};return t.jsx(i,{value:e,onValueChange:a,externalAttachedContent:s,onAttachedContentChange:o,onSubmit:b,isLoading:S,placeholder:"Type a message or drop files..."})}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Type a message or drop files..."
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Ask me anything about your formula..."
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Processing your request...",
    isLoading: true
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Chat is disabled",
    disabled: true
  }
}`,...u.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState("How can I reduce the sugar content in my chocolate bar?");
    return <ChatInputWithAttachment value={value} onValueChange={setValue} placeholder="Type a message..." />;
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState("");
    const [attachments, setAttachments] = useState<Array<{
      id: string;
      type: string;
      attributes: {
        name: string;
      };
    }>>([{
      id: "1",
      type: "ingredient",
      attributes: {
        name: "Dark Chocolate.pdf"
      }
    }, {
      id: "2",
      type: "formula",
      attributes: {
        name: "Formula v2.3"
      }
    }]);
    return <ChatInputWithAttachment value={value} onValueChange={setValue} externalAttachedContent={attachments as any} onAttachedContentChange={setAttachments as any} placeholder="Type a message with attachments..." />;
  }
}`,...d.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState("Please review these files");
    const [attachments, setAttachments] = useState<Array<{
      id: string;
      type: string;
      attributes: {
        name: string;
      };
    }>>([{
      id: "1",
      type: "ingredient",
      attributes: {
        name: "Cocoa_Powder_Specs.pdf"
      }
    }, {
      id: "2",
      type: "ingredient",
      attributes: {
        name: "Sugar_Analysis.pdf"
      }
    }, {
      id: "3",
      type: "formula",
      attributes: {
        name: "Original_Formula_v1.0"
      }
    }, {
      id: "4",
      type: "ingredient",
      attributes: {
        name: "Milk_Powder_Certificate.pdf"
      }
    }, {
      id: "5",
      type: "formula",
      attributes: {
        name: "Test_Batch_Results"
      }
    }]);
    return <ChatInputWithAttachment value={value} onValueChange={setValue} externalAttachedContent={attachments as any} onAttachedContentChange={setAttachments as any} placeholder="Type a message..." />;
  }
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Type a message...",
    leftActions: <div className="pf-story-ai-assistant-chat-input-with-attachment-actions">
        <Button size="icon" variant="ghost" className="pf-story-ai-assistant-chat-input-with-attachment-action-icon">
          <FileText className="pf-story-icon" />
        </Button>
        <Button size="icon" variant="ghost" className="pf-story-ai-assistant-chat-input-with-attachment-action-icon">
          <ImageIcon className="pf-story-icon" />
        </Button>
      </div>
  }
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: "Type a message...",
    rightActions: <Button size="sm" variant="default">
        Send & Close
      </Button>
  }
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState("");
    const [attachments, setAttachments] = useState<Array<{
      id: string;
      type: string;
      attributes: {
        name: string;
      };
    }>>([]);
    const [isLoading, setIsLoading] = useState(false);
    const handleSubmit = () => {
      setIsLoading(true);
      setTimeout(() => {
        console.log("Submitted:", {
          value,
          attachments
        });
        setValue("");
        setAttachments([]);
        setIsLoading(false);
      }, 2000);
    };
    return <ChatInputWithAttachment value={value} onValueChange={setValue} externalAttachedContent={attachments as any} onAttachedContentChange={setAttachments as any} onSubmit={handleSubmit} isLoading={isLoading} placeholder="Type a message or drop files..." />;
  }
}`,...y.parameters?.docs?.source}}};const jt=["Default","WithPlaceholder","Loading","Disabled","WithPrefilledText","WithAttachments","WithManyAttachments","WithCustomLeftActions","WithCustomRightActions","Interactive"];export{c as Default,u as Disabled,y as Interactive,p as Loading,d as WithAttachments,g as WithCustomLeftActions,f as WithCustomRightActions,h as WithManyAttachments,m as WithPlaceholder,l as WithPrefilledText,jt as __namedExportsOrder,Pt as default};
