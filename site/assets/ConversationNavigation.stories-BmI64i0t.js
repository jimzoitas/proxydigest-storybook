import{a as u,j as o}from"./iframe-BUYvqojb.js";import{C as l,a as d}from"./CreateNewChatButton-CmEzK5xp.js";import"./preload-helper-PPVm8Dsz.js";import"./button-E1P9U0l7.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./Separator-QYl7fCgp.js";import"./stringifyLocale-BMPUsiav.js";import"./input-hpi2s7KK.js";import"./chevron-right-Bp52iU-K.js";import"./circle-BUHAxp54.js";import"./tooltip-core-B1CGP6kB.js";import"./use-text-truncation-OdmI1fFc.js";import"./trackPosthogEvent-BPXpKr3I.js";import"./buildNoteSnapshot-Jy8IfV6L.js";import"./jspdf.es.min-CTkpvAQL.js";import"./marked.esm-B5D8JARp.js";import"./downloadIdea-C2DrnPkf.js";import"./types-BtVgDmVp.js";import"./table-cell-sizing-JOxV4Up8.js";import"./SaveAsNoteDialog-h00pmDUF.js";import"./label-D0aty6LX.js";import"./dialog-CUkse23B.js";import"./overlay-dialog-DlAH9sob.js";import"./use-api-DfvOb9dr.js";import"./jsonApiHandler-MwxakBY5.js";import"./request-Cx6cjtnx.js";import"./use-permissions-CdAjcutq.js";import"./createQuickFeedback-BhxFvaJX.js";import"./apiUrl-BfsqMGkV.js";import"./use-current-formula-project-D8ZbJTc4.js";import"./use-current-module-FCYziQxk.js";import"./ellipsis-Ed3Q4w1e.js";import"./copy-BUVdQ-Fy.js";import"./pencil-GuunR0Bo.js";import"./download-DTJ9-Xve.js";import"./notebook-pen-D66WegiG.js";import"./aiAssistant.selectors-C4zYpoFq.js";import"./Text-C0MHWR1N.js";import"./SecondaryNavigation-DWuSJqRH.js";import"./ExpandableTextTrigger-UFE-JrRd.js";import"./plus-BMhHet3E.js";import"./panel-left-close-BKKRWnw9.js";import"./collapsible-DzpN9VOt.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";import"./checkbox-CUwwtwtS.js";import"./minus-BrWs8s8L.js";import"./use-mobile-9YnURjwY.js";import"./separator-Dwk_2pS2.js";import"./sheet-BjvXOhzX.js";import"./skeleton-svpF5_iz.js";import"./panel-left-BBhoObVs.js";import"./resizable-kPIzhQqZ.js";import"./grip-vertical-DvDEcdFd.js";import"./panel-left-open-BBnThybZ.js";import"./link-BKB4ZxWr.js";import"./GradientButton-Br1a2ete.js";import"./input-field-m7pG2QA9.js";import"./number-field-BUX7ZIOF.js";import"./GradientIcon-BS3FLoDQ.js";import"./InfoAlert-CEJ9YGjJ.js";import"./circle-x-eCKVQOUX.js";import"./circle-check-big-BVtgRX8w.js";import"./triangle-alert-DcNDE-9R.js";import"./info-C0ASPgRd.js";import"./EmptyState-Cybye966.js";import"./StatusIndicator-Ch1uPuD9.js";import"./proxy-ai-BQbBiqH7.js";import"./QuickActionCard-Ciqip4KC.js";import"./badge-Cx_pE7N0.js";import"./AIComposer-YtgNQGEx.js";import"./message-square-D4noYE_t.js";import"./layers-CZD6EF1G.js";import"./prompt-input-Drr14PkY.js";import"./textarea-BfG51GQj.js";import"./file-upload-DXZy2fgy.js";import"./composed-typography-CteEaQGM.js";import"./arrow-up-right-CdLcjPfD.js";import"./sparkles-BTWPUFRp.js";import"./square-Cn5Yewdx.js";import"./arrow-up-CulU8AR7.js";import"./book-open-ByZDKZZ8.js";import"./book-o2efcHVa.js";import"./use-route-formula-CXxqe3-C.js";const{expect:p,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__;function v(){const a=u(t=>t.aiAssistant.conversation.recipe_formulation_advisor);return o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-frame",children:[o.jsxs("div",{className:"pf-story-ai-assistant-conversation-navigation-header",children:[o.jsx(d,{}),o.jsx(l,{})]}),o.jsx("output",{"aria-label":"Conversation state",children:a.id?"Existing conversation":"Fresh conversation"})]})}const h={aiAssistant:{assistantScope:"recipe_formulation_advisor",conversation:{recipe_formulation_advisor:{id:"chat-local",title:"Oat drink exploration",messageHistory:[]}}}},Wt={title:"Patterns/ProxyAI/Conversation navigation",id:"patterns-ai-conversation-navigation",component:v,subcomponents:{ConversationTitle:d,CreateNewChatButton:l},tags:["autodocs"],parameters:{store:{preloadedState:h},docs:{description:{component:`These real Redux-connected controls navigate the current scoped conversation. ConversationTitle derives the title from the active conversation/history item and opens rename, copy ID, download and save-note actions. CreateNewChatButton is disabled without an active scope and existing conversation; it resets the target scope with the production compound actions. Regulatory preserves current-recipe context, and Ideas clears its selected/generated idea context.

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
