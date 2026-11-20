import{a as u,j as o}from"./iframe-Dl1lDpzy.js";import{C as l,a as d}from"./CreateNewChatButton-DQLsIqoE.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BSELBa7P.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./dropdown-menu-lQucYkwu.js";import"./menu-dmM5Em3E.js";import"./Separator-DTHddR52.js";import"./stringifyLocale-BMPUsiav.js";import"./input-C8Jgleae.js";import"./chevron-right-BoGOSJYF.js";import"./circle-CDbQ0yTh.js";import"./tooltip-core-BWB2b2ul.js";import"./use-text-truncation-dOeD63YO.js";import"./trackPosthogEvent-D6UqhNws.js";import"./buildNoteSnapshot-r96We5Ix.js";import"./jspdf.es.min-BYK4RKXV.js";import"./marked.esm-B5D8JARp.js";import"./downloadIdea-Baep2FBm.js";import"./types-BtVgDmVp.js";import"./table-cell-sizing-PKDJvZ6c.js";import"./SaveAsNoteDialog-pVDSnX5g.js";import"./label-BP-CyVRA.js";import"./dialog-Bc3pQdT_.js";import"./overlay-dialog-BFwsuOBu.js";import"./use-api-r7lGeUwD.js";import"./jsonApiHandler-C0lzjZUC.js";import"./request-DDKV_C2H.js";import"./use-permissions-Dn-YEyIP.js";import"./createQuickFeedback-BhxFvaJX.js";import"./apiUrl-BfsqMGkV.js";import"./use-current-formula-project-2m_CqEmM.js";import"./use-current-module-DaOuEhve.js";import"./ellipsis-B4lQx-Pn.js";import"./copy-BpOm71SP.js";import"./pencil-B3Vy41AQ.js";import"./download-CaJoDciK.js";import"./notebook-pen-DNKRA2_9.js";import"./aiAssistant.selectors-Th96TdA2.js";import"./Text-ClOD3Eta.js";import"./SecondaryNavigation-CvXnT3en.js";import"./ExpandableTextTrigger-ANwSUy8r.js";import"./plus-DHbYhL9E.js";import"./panel-left-close-niwSu3x-.js";import"./collapsible-xn5OXJtJ.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./search-field-ezvuKQT2.js";import"./index.module-CdUWkv7M.js";import"./checkbox-DoW35lTr.js";import"./minus-D8gY9Q7x.js";import"./use-mobile-9rIIVi9O.js";import"./separator-B86NkOt7.js";import"./sheet-BXvHeCVK.js";import"./skeleton-Bv6B6lMS.js";import"./panel-left-DqiUJ_lt.js";import"./resizable-B_NVzpQl.js";import"./grip-vertical-Cp8YKylH.js";import"./panel-left-open-DfTiNGUd.js";import"./link-ufvDFM6r.js";import"./GradientButton-RD35Tkr3.js";import"./input-field-FjwkJQ4x.js";import"./number-field-CEJ0GWgI.js";import"./GradientIcon-B3RLh_4a.js";import"./InfoAlert-C9tBLrEv.js";import"./circle-x-BclgWsgb.js";import"./circle-check-big-DFUocRZ7.js";import"./triangle-alert-B1vR27k9.js";import"./info-rupBc8VD.js";import"./EmptyState-CGwjAhXl.js";import"./StatusIndicator-D2P0pzAK.js";import"./proxy-ai-CndoLBw0.js";import"./QuickActionCard-Cw3XxoFK.js";import"./badge-C_gh9Fxq.js";import"./AIComposer-DOSqBxNu.js";import"./message-square-B11qfzk-.js";import"./layers-BthGqzMB.js";import"./prompt-input-DT6yLGch.js";import"./textarea-rhsJmV8-.js";import"./file-upload-DXL6MHYm.js";import"./composed-typography-BakEe9F7.js";import"./arrow-up-right-D7ECQk3z.js";import"./sparkles-CxIusHsX.js";import"./square-CyUSMXHH.js";import"./arrow-up-Bt_x70qJ.js";import"./book-open-BhWX7se3.js";import"./book-DPlGsCzF.js";import"./use-route-formula-Cc2zcOMi.js";const{expect:p,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__;function v(){const a=u(t=>t.aiAssistant.conversation.recipe_formulation_advisor);return o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-frame",children:[o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-header",children:[o.jsx(d,{}),o.jsx(l,{})]}),o.jsx("output",{"aria-label":"Conversation state",children:a.id?"Existing conversation":"Fresh conversation"})]})}const h={aiAssistant:{assistantScope:"recipe_formulation_advisor",conversation:{recipe_formulation_advisor:{id:"chat-local",title:"Oat drink exploration",messageHistory:[]}}}},Wt={title:"Patterns/ProxyAI/Conversation navigation",id:"patterns-ai-conversation-navigation",component:v,subcomponents:{ConversationTitle:d,CreateNewChatButton:l},tags:["autodocs"],parameters:{store:{preloadedState:h},docs:{description:{component:`These real Redux-connected controls navigate the current scoped conversation. ConversationTitle derives the title from the active conversation/history item and opens rename, copy ID, download and save-note actions. CreateNewChatButton is disabled without an active scope and existing conversation; it resets the target scope with the production compound actions. Regulatory preserves current-recipe context, and Ideas clears its selected/generated idea context.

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
