import{a as u,j as o}from"./iframe-CNrmOxUU.js";import{C as l,a as d}from"./CreateNewChatButton-dPSyxNUs.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DCLvV-6D.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./Separator-CZGwFj8V.js";import"./stringifyLocale-BMPUsiav.js";import"./input-D0WTQGcE.js";import"./chevron-right-DuVoHRiK.js";import"./circle-Dsy9hFyy.js";import"./tooltip-core-BjtsRrj5.js";import"./use-text-truncation-DrZtUHbJ.js";import"./trackPosthogEvent-HA0W5N2Y.js";import"./buildNoteSnapshot-BiyJ1GWz.js";import"./jspdf.es.min-MXEzalwV.js";import"./marked.esm-B5D8JARp.js";import"./downloadIdea-C6BcrVRP.js";import"./types-BtVgDmVp.js";import"./table-cell-sizing-B7QlU_V8.js";import"./SaveAsNoteDialog-CHBGENPm.js";import"./label-C0H0vs4m.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./use-api-D7M6FYpK.js";import"./jsonApiHandler-BmUvddsL.js";import"./request-DvIYqf0n.js";import"./use-permissions-D2UHuFv0.js";import"./createQuickFeedback-BhxFvaJX.js";import"./apiUrl-BfsqMGkV.js";import"./use-current-formula-project-BRYtxqer.js";import"./use-current-module-Bhql0gO-.js";import"./ellipsis-Cri1xCXB.js";import"./copy-CbzqVyD1.js";import"./pencil-DLqHuHs2.js";import"./download-C5VXMika.js";import"./notebook-pen-Ca2P3uN6.js";import"./aiAssistant.selectors-CpGzUKS-.js";import"./Text-Bt0O-SZf.js";import"./SecondaryNavigation-1U0P1WwG.js";import"./ExpandableTextTrigger-IVqlqC8M.js";import"./plus-Cnzk0n2E.js";import"./panel-left-close-BctZqs7U.js";import"./collapsible-DLvPSKvr.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./use-mobile-aXhyYgQ4.js";import"./separator-CY0axqhH.js";import"./sheet-BArGBHME.js";import"./skeleton-15SZqd6J.js";import"./panel-left-2p3cSX3C.js";import"./resizable-C2FjG4-0.js";import"./grip-vertical-D7TV5BqO.js";import"./panel-left-open-CCbxDrmm.js";import"./link-CcKA_GFb.js";import"./GradientButton-Dr4sV-gr.js";import"./input-field-Ct4eZ6XH.js";import"./number-field-BtRmBZca.js";import"./GradientIcon-Bd4RCQNU.js";import"./InfoAlert-DPaujrwQ.js";import"./circle-x-DNh5hHjW.js";import"./circle-check-big-Cd75i8SZ.js";import"./triangle-alert-BsCxWRH8.js";import"./info-Cw9MLkPO.js";import"./EmptyState-CXc83DXZ.js";import"./StatusIndicator-B6I8dl5U.js";import"./proxy-ai-Bne865XO.js";import"./QuickActionCard-CFI3h1VG.js";import"./badge-Dkeo1nUP.js";import"./AIComposer-CJWfXKJT.js";import"./message-square-CGWV-t_5.js";import"./layers-D5Dsx4Z9.js";import"./prompt-input-EH8GeS26.js";import"./textarea-2pjUj096.js";import"./file-upload-Boy8PUO4.js";import"./composed-typography-C4xms17p.js";import"./arrow-up-right-Dph3hrwZ.js";import"./sparkles-Cgr13CWu.js";import"./square-D64j-InR.js";import"./arrow-up-BGNlj2YI.js";import"./book-open-Dw13hY0n.js";import"./book-Dckz-iXF.js";import"./use-route-formula-DPdE2SYh.js";const{expect:p,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__;function v(){const a=u(t=>t.aiAssistant.conversation.recipe_formulation_advisor);return o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-frame",children:[o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-header",children:[o.jsx(d,{}),o.jsx(l,{})]}),o.jsx("output",{"aria-label":"Conversation state",children:a.id?"Existing conversation":"Fresh conversation"})]})}const h={aiAssistant:{assistantScope:"recipe_formulation_advisor",conversation:{recipe_formulation_advisor:{id:"chat-local",title:"Oat drink exploration",messageHistory:[]}}}},Wt={title:"Patterns/ProxyAI/Conversation navigation",id:"patterns-ai-conversation-navigation",component:v,subcomponents:{ConversationTitle:d,CreateNewChatButton:l},tags:["autodocs"],parameters:{store:{preloadedState:h},docs:{description:{component:`These real Redux-connected controls navigate the current scoped conversation. ConversationTitle derives the title from the active conversation/history item and opens rename, copy ID, download and save-note actions. CreateNewChatButton is disabled without an active scope and existing conversation; it resets the target scope with the production compound actions. Regulatory preserves current-recipe context, and Ideas clears its selected/generated idea context.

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
