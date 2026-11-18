import{a as u,j as o}from"./iframe-DtSphGVc.js";import{C as l,a as d}from"./CreateNewChatButton-BzEiQzgj.js";import"./preload-helper-PPVm8Dsz.js";import"./button-fZ8R-AvC.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./dropdown-menu-A5VXVQeg.js";import"./menu-DdGXGi9E.js";import"./Separator-zO4vqkbE.js";import"./stringifyLocale-BMPUsiav.js";import"./input-DyU61ZsC.js";import"./chevron-right-BQGQi5Mt.js";import"./circle-Vcizducv.js";import"./tooltip-core-CrHs84fz.js";import"./use-text-truncation-DFYDylM7.js";import"./trackPosthogEvent-CIJM7kpD.js";import"./buildNoteSnapshot-BiuO_K03.js";import"./jspdf.es.min-5su32EID.js";import"./marked.esm-B5D8JARp.js";import"./downloadIdea-DHZrRhPt.js";import"./types-BtVgDmVp.js";import"./table-cell-sizing-BpjdMkg_.js";import"./SaveAsNoteDialog-8Ii58qv2.js";import"./label-DGVYlsMJ.js";import"./dialog-BC8ikXUj.js";import"./overlay-dialog-C1iZUqKV.js";import"./use-api-BdUxMEe8.js";import"./jsonApiHandler-CZOkjcJ4.js";import"./request-BGgcyMbJ.js";import"./use-permissions-yp2pm-lK.js";import"./createQuickFeedback-BhxFvaJX.js";import"./apiUrl-BfsqMGkV.js";import"./use-current-formula-project-BjgktEh4.js";import"./use-current-module-C0zEWomG.js";import"./ellipsis-DnkWcaIX.js";import"./copy-DiR9cVPh.js";import"./pencil-CGW8n6Ux.js";import"./download-CIjlBQSv.js";import"./notebook-pen-CWrGYySc.js";import"./aiAssistant.selectors-Ds7J7NY4.js";import"./Text-DDBllPkk.js";import"./SecondaryNavigation-CWHSmUYy.js";import"./ExpandableTextTrigger-LpqP7O3o.js";import"./plus-B8P7xvWe.js";import"./panel-left-close-DPVB5O0o.js";import"./collapsible-BSLT47gP.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";import"./checkbox-DKGlpd5l.js";import"./minus-BGao5gPV.js";import"./use-mobile-1tRm5BE4.js";import"./separator-BwdFwkiw.js";import"./sheet-XDjP6Zxs.js";import"./skeleton-DVv_kbQS.js";import"./panel-left-C0w_LBUY.js";import"./resizable-dSlb91lb.js";import"./grip-vertical-RluI_O8_.js";import"./panel-left-open-CAu8nQiH.js";import"./link-BNbULD7h.js";import"./GradientButton-Bv51HFrV.js";import"./input-field-C3aWemRa.js";import"./number-field-BFJNFOZT.js";import"./GradientIcon-t3oMB4M_.js";import"./InfoAlert-DiU8Jp_-.js";import"./circle-x-vWSCmQWG.js";import"./circle-check-big-B8uilyJ9.js";import"./triangle-alert-ChMz1PIz.js";import"./info-CL2aBsV6.js";import"./EmptyState-DXhSJuUw.js";import"./StatusIndicator-Bo3bKUpn.js";import"./proxy-ai-A1bWLe4u.js";import"./QuickActionCard-B0wSpKEK.js";import"./badge-DMHfI2ir.js";import"./AIComposer-C4vLsv_b.js";import"./message-square-Ch9vIuZD.js";import"./layers-DWDYP9TM.js";import"./prompt-input-Ppo2LqLj.js";import"./textarea-BpsJnVJj.js";import"./file-upload-DLZInfkA.js";import"./composed-typography-C2xltl5H.js";import"./arrow-up-right-6z7sDYWT.js";import"./sparkles-CQT1l3Kh.js";import"./square-BJ5BMcfW.js";import"./arrow-up-4Y74wRAZ.js";import"./book-open-CX5GgdvW.js";import"./book-DZpU9TdD.js";import"./use-route-formula-DVjJKrS4.js";const{expect:p,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__;function v(){const a=u(t=>t.aiAssistant.conversation.recipe_formulation_advisor);return o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-frame",children:[o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-header",children:[o.jsx(d,{}),o.jsx(l,{})]}),o.jsx("output",{"aria-label":"Conversation state",children:a.id?"Existing conversation":"Fresh conversation"})]})}const h={aiAssistant:{assistantScope:"recipe_formulation_advisor",conversation:{recipe_formulation_advisor:{id:"chat-local",title:"Oat drink exploration",messageHistory:[]}}}},Wt={title:"Patterns/ProxyAI/Conversation navigation",id:"patterns-ai-conversation-navigation",component:v,subcomponents:{ConversationTitle:d,CreateNewChatButton:l},tags:["autodocs"],parameters:{store:{preloadedState:h},docs:{description:{component:`These real Redux-connected controls navigate the current scoped conversation. ConversationTitle derives the title from the active conversation/history item and opens rename, copy ID, download and save-note actions. CreateNewChatButton is disabled without an active scope and existing conversation; it resets the target scope with the production compound actions. Regulatory preserves current-recipe context, and Ideas clears its selected/generated idea context.

### API and ownership
Both controls use the application's store and route rather than invented props. The scenario picker selects Existing or Fresh Redux fixtures. Rename dispatches updateConversationTitle with trimmed title and conversation ID; the saga owns persistence and completion. New chat changes the actual reducer state here. Copy, downloads and save-note retain their source implementations; clipboard/file delivery and backend persistence are not implied by this fixture.

### Accessibility and anatomy
Title button → menu → optional rename field and Save/Cancel; adjacent new-chat button → fresh scoped state. Preserve menu keyboard navigation, cancellation and focus return. A title with no conversation is omitted, not replaced with dummy content. Use the real conversation host when pending-upload policies need enforcement; this button alone has no upload guard contract.`}}}},n={},r={play:async({canvasElement:a})=>{const t=m(a);await e.click(t.getByRole("button",{name:/New chat/i})),await p(t.getByLabelText("Conversation state")).toHaveTextContent("Fresh conversation"),await p(t.getByRole("button",{name:/New chat/i})).toBeDisabled()}},i={play:async({canvasElement:a})=>{const t=m(a);await e.click(t.getByRole("button",{name:"Oat drink exploration"})),await e.click(await m(document.body).findByRole("menuitem",{name:"Rename"})),await e.clear(t.getByRole("textbox")),await e.type(t.getByRole("textbox"),"Uncommitted title"),await e.click(t.getByRole("button",{name:"Cancel"})),await p(t.getByRole("button",{name:"Oat drink exploration"})).toBeVisible()}},s={parameters:{store:{preloadedState:{aiAssistant:{assistantScope:"recipe_formulation_advisor"}}}}},c={parameters:{docs:{description:{story:"The actual conversation title menu and adjacent fresh-chat action. The readout below observes the reducer and is story-only."}}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: /New chat/i
    }));
    await expect(canvas.getByLabelText("Conversation state")).toHaveTextContent("Fresh conversation");
    await expect(canvas.getByRole("button", {
      name: /New chat/i
    })).toBeDisabled();
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Oat drink exploration"
    }));
    await userEvent.click(await within(document.body).findByRole("menuitem", {
      name: "Rename"
    }));
    await userEvent.clear(canvas.getByRole("textbox"));
    await userEvent.type(canvas.getByRole("textbox"), "Uncommitted title");
    await userEvent.click(canvas.getByRole("button", {
      name: "Cancel"
    }));
    await expect(canvas.getByRole("button", {
      name: "Oat drink exploration"
    })).toBeVisible();
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        aiAssistant: {
          assistantScope: "recipe_formulation_advisor"
        }
      }
    }
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "The actual conversation title menu and adjacent fresh-chat action. The readout below observes the reducer and is story-only."
      }
    }
  }
}`,...c.parameters?.docs?.source}}};const Xt=["Playground","NewChat","RenameCancel","Fresh","Anatomy"];export{c as Anatomy,s as Fresh,r as NewChat,n as Playground,i as RenameCancel,Xt as __namedExportsOrder,Wt as default};
