import{a as u,j as o}from"./iframe-BPqeFqF_.js";import{C as l,a as d}from"./CreateNewChatButton-CWNQztUd.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CY8j4oTw.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./dropdown-menu-dGPn6CNe.js";import"./menu-BoQpY8ab.js";import"./Separator-C-DTjUAn.js";import"./stringifyLocale-BMPUsiav.js";import"./input-jo3goDR4.js";import"./chevron-right-Cjk-HvYK.js";import"./circle-eENTCEVT.js";import"./tooltip-core-Dk_igj1d.js";import"./use-text-truncation-DeRP_onh.js";import"./trackPosthogEvent-C_oLLfZ-.js";import"./buildNoteSnapshot-BsOLKKNh.js";import"./jspdf.es.min-yzETKOfB.js";import"./marked.esm-B5D8JARp.js";import"./downloadIdea-Cwd5CTW-.js";import"./types-BtVgDmVp.js";import"./table-cell-sizing-8GIsY5S7.js";import"./SaveAsNoteDialog-BFD6NcAV.js";import"./label-TsleLH93.js";import"./dialog-C3j1F8hO.js";import"./overlay-dialog-9d4oFPMz.js";import"./use-api-Db4IxWsz.js";import"./jsonApiHandler-6W8_Y-SW.js";import"./request-BlNulcuR.js";import"./use-permissions-7WqPmVNE.js";import"./createQuickFeedback-BhxFvaJX.js";import"./apiUrl-BfsqMGkV.js";import"./use-current-formula-project-Vh8gu2_q.js";import"./use-current-module-BvSGjL3H.js";import"./ellipsis-Be2sojDE.js";import"./copy-DoMhFNVZ.js";import"./pencil-Bq5Ukvff.js";import"./download-BTLEDyim.js";import"./notebook-pen-DBTTzP1O.js";import"./aiAssistant.selectors-D08BcPCy.js";import"./Text-CJ4xWETn.js";import"./SecondaryNavigation-CPEwRgBb.js";import"./ExpandableTextTrigger-_IhaZ5im.js";import"./plus-CjOgBVVM.js";import"./panel-left-close-B-09OZdU.js";import"./collapsible-Clx_FpOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./search-field-DpJ5Lg1i.js";import"./index.module-LPyEgvGY.js";import"./checkbox-N6zN72Sw.js";import"./minus-LBppxXmt.js";import"./use-mobile-DD1_lPiH.js";import"./separator-DG9-XOmg.js";import"./sheet-DvHAUoAm.js";import"./skeleton-Bqtcu_hj.js";import"./panel-left-D9DkfazW.js";import"./resizable-Bgg8Q7qz.js";import"./grip-vertical-CrMeTnda.js";import"./panel-left-open-DSNVySc5.js";import"./link-BLfpTZLU.js";import"./GradientButton-CtPQ2DPS.js";import"./input-field-C7uOhGwj.js";import"./number-field-D4gITXge.js";import"./GradientIcon-CZ5awOon.js";import"./InfoAlert-DGQESaKQ.js";import"./circle-x-CuM_ybQ2.js";import"./circle-check-big-DV37blWA.js";import"./triangle-alert-CsRHjKus.js";import"./info-VrIrpNHN.js";import"./EmptyState-B018CoMR.js";import"./StatusIndicator-DYYjfeCH.js";import"./proxy-ai-PzNQRESV.js";import"./QuickActionCard-3QKGHVEg.js";import"./badge-h-1BWkpz.js";import"./AIComposer-BXaSjtTk.js";import"./message-square-DOyUlF_a.js";import"./layers-C51lkqp0.js";import"./prompt-input-DiV4rhsc.js";import"./textarea-BRyeuo5x.js";import"./file-upload-D3fImp5M.js";import"./composed-typography-BVYc5ruV.js";import"./arrow-up-right-_2AcwrF7.js";import"./sparkles-J3u52tlJ.js";import"./square-f2L8dpJ6.js";import"./arrow-up-CKEF8_eA.js";import"./book-open-Bd0jE3vd.js";import"./book-BvsMoj6Y.js";import"./use-route-formula-BgeHGKj3.js";const{expect:p,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__;function v(){const a=u(t=>t.aiAssistant.conversation.recipe_formulation_advisor);return o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-frame",children:[o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-header",children:[o.jsx(d,{}),o.jsx(l,{})]}),o.jsx("output",{"aria-label":"Conversation state",children:a.id?"Existing conversation":"Fresh conversation"})]})}const h={aiAssistant:{assistantScope:"recipe_formulation_advisor",conversation:{recipe_formulation_advisor:{id:"chat-local",title:"Oat drink exploration",messageHistory:[]}}}},Wt={title:"Patterns/ProxyAI/Conversation navigation",id:"patterns-ai-conversation-navigation",component:v,subcomponents:{ConversationTitle:d,CreateNewChatButton:l},tags:["autodocs"],parameters:{store:{preloadedState:h},docs:{description:{component:`These real Redux-connected controls navigate the current scoped conversation. ConversationTitle derives the title from the active conversation/history item and opens rename, copy ID, download and save-note actions. CreateNewChatButton is disabled without an active scope and existing conversation; it resets the target scope with the production compound actions. Regulatory preserves current-recipe context, and Ideas clears its selected/generated idea context.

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
