import{j as e,r as O}from"./iframe-Dl1lDpzy.js";import{B as T}from"./button-BSELBa7P.js";import{P as x}from"./PromptGuidePopUp-C9OQZ68c.js";import{R as f,I as b,F as w}from"./RegulatoryPlaybook-Cmeem0Np.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./composed-typography-BakEe9F7.js";import"./Text-ClOD3Eta.js";import"./SecondaryNavigation-CvXnT3en.js";import"./dropdown-menu-lQucYkwu.js";import"./menu-dmM5Em3E.js";import"./Separator-DTHddR52.js";import"./stringifyLocale-BMPUsiav.js";import"./input-C8Jgleae.js";import"./chevron-right-BoGOSJYF.js";import"./circle-CDbQ0yTh.js";import"./ExpandableTextTrigger-ANwSUy8r.js";import"./ellipsis-B4lQx-Pn.js";import"./plus-DHbYhL9E.js";import"./panel-left-close-niwSu3x-.js";import"./collapsible-xn5OXJtJ.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./search-field-ezvuKQT2.js";import"./index.module-CdUWkv7M.js";import"./checkbox-DoW35lTr.js";import"./minus-D8gY9Q7x.js";import"./dialog-Bc3pQdT_.js";import"./overlay-dialog-BFwsuOBu.js";import"./use-mobile-9rIIVi9O.js";import"./separator-B86NkOt7.js";import"./sheet-BXvHeCVK.js";import"./skeleton-Bv6B6lMS.js";import"./panel-left-DqiUJ_lt.js";import"./resizable-B_NVzpQl.js";import"./grip-vertical-Cp8YKylH.js";import"./panel-left-open-DfTiNGUd.js";import"./link-ufvDFM6r.js";import"./GradientButton-RD35Tkr3.js";import"./input-field-FjwkJQ4x.js";import"./number-field-CEJ0GWgI.js";import"./GradientIcon-B3RLh_4a.js";import"./InfoAlert-C9tBLrEv.js";import"./circle-x-BclgWsgb.js";import"./circle-check-big-DFUocRZ7.js";import"./triangle-alert-B1vR27k9.js";import"./info-rupBc8VD.js";import"./EmptyState-CGwjAhXl.js";import"./StatusIndicator-D2P0pzAK.js";import"./proxy-ai-CndoLBw0.js";import"./QuickActionCard-Cw3XxoFK.js";import"./badge-C_gh9Fxq.js";import"./AIComposer-DOSqBxNu.js";import"./message-square-B11qfzk-.js";import"./layers-BthGqzMB.js";import"./prompt-input-DT6yLGch.js";import"./textarea-rhsJmV8-.js";import"./file-upload-DXL6MHYm.js";import"./arrow-up-right-D7ECQk3z.js";import"./sparkles-CxIusHsX.js";import"./square-CyUSMXHH.js";import"./arrow-up-Bt_x70qJ.js";import"./book-open-BhWX7se3.js";import"./book-DPlGsCzF.js";import"./sparkle-UiH_XSBX.js";import"./composed-trigger-Cl7Ef3A_.js";import"./accordion-Xj1014La.js";import"./accordion-DObkRNFr.js";import"./form-D69Ivcfh.js";import"./label-BP-CyVRA.js";import"./sonner-cvAP3vjr.js";import"./icons-CkV9h6C3.js";const{expect:s,userEvent:i,within:h}=__STORYBOOK_MODULE_TEST__;function v({guide:o,initialOpen:t=!1}){const[a,n]=O.useState(t);return e.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[e.jsx(T,{onClick:()=>n(!0),children:"Open guidance"}),e.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:a?"Open":"Closed"}),o==="prompt"&&e.jsx(x,{open:a,onOpenChange:n}),o==="formulation"&&e.jsx(w,{open:a,onOpenChange:n}),o==="ideas"&&e.jsx(b,{open:a,onOpenChange:n}),o==="regulatory"&&e.jsx(f,{open:a,onOpenChange:n})]})}const Le={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:v,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:w,IdeasPlaybook:b,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and shared ModalPanel. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
Each source accepts controlled open and onOpenChange. The host owns visibility and placement. The surrounding relative frame only supplies the same positioning context these absolute panels expect in the chat. Prompt guidance is a static role/task/context/reasoning/output/conditions reference; the playbooks use their real accordions, with Formulation initially opening Start here. Their different authored content is retained, not rewritten as story data.`,`### Interaction boundaries
The footer Close action calls onOpenChange(false); playbooks also close from their outer backdrop while the panel stops click propagation. ModalPanel now uses the shared Base UI dialog semantics for focus trapping, Escape and restoration, while retaining the existing panel position and backdrop ownership. Its icon close is named. The named footer Close action is exercised below. Formulation's copy-prompt actions depend on browser clipboard permission and are not exercised here.`].join(`

`)}}}},y=async({canvasElement:o})=>{const t=h(o);await i.click(t.getByRole("button",{name:"Open guidance"})),await s(t.getByLabelText("Guidance state")).toHaveTextContent("Open"),await i.click(t.getAllByRole("button",{name:"Close"}).slice(-1)[0]),await s(t.getByLabelText("Guidance state")).toHaveTextContent("Closed")},p={args:{initialOpen:!0},parameters:{docs:{story:{inline:!1,height:800},description:{story:"The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."}}},play:async()=>{await s(await h(document.body).findByRole("dialog")).toBeVisible()}},c={play:y},l={args:{guide:"formulation"},play:y},m={args:{guide:"ideas"},play:async({canvasElement:o})=>{const t=h(o);await i.click(t.getByRole("button",{name:"Open guidance"}));const a=t.getByRole("button",{name:"Ideas Assistant"});await i.click(a),await s(a).toHaveAttribute("aria-expanded","true"),await s(t.getByText("Try asking:")).toBeVisible(),await i.click(t.getAllByRole("button",{name:"Close"}).slice(-1)[0])}},d={args:{guide:"regulatory"},play:y},u={render:o=>e.jsxs("div",{children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host trigger owns controlled visibility."}),e.jsx("li",{children:"ModalPanel supplies the dialog title, named icon close, focus containment and Escape restoration."}),e.jsx("li",{children:"The authored guidance content retains its original accordions and copy-prompt actions."}),e.jsx("li",{children:"The footer provides a persistent Close action."})]}),e.jsx(v,{...o})]})},r={args:{initialOpen:!0}},g={args:{initialOpen:!0,guide:"formulation"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 800
      },
      description: {
        story: "The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."
      }
    }
  },
  play: async () => {
    await expect(await within(document.body).findByRole("dialog")).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: openAndClose
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    guide: "formulation"
  },
  play: openAndClose
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    guide: "ideas"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open guidance"
    }));
    const accordion = canvas.getByRole("button", {
      name: "Ideas Assistant"
    });
    await userEvent.click(accordion);
    await expect(accordion).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Try asking:")).toBeVisible();
    await userEvent.click(canvas.getAllByRole("button", {
      name: "Close"
    }).slice(-1)[0]);
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    guide: "regulatory"
  },
  play: openAndClose
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <ol>
        <li>The host trigger owns controlled visibility.</li>
        <li>
          ModalPanel supplies the dialog title, named icon close, focus
          containment and Escape restoration.
        </li>
        <li>
          The authored guidance content retains its original accordions and
          copy-prompt actions.
        </li>
        <li>The footer provides a persistent Close action.</li>
      </ol>
      <PromptGuidanceExample {...args} />
    </div>
}`,...u.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  }
}`,...r.parameters?.docs?.source},description:{story:"Anatomy renders the actual controlled panel, without a synthetic screenshot or authored play.",...r.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true,
    guide: "formulation"
  }
}`,...g.parameters?.docs?.source}}};const Ne=["Playground","OpenAndClose","Formulation","Ideas","Regulatory","Anatomy","AnatomyOpen","AnatomyFormulation"];export{u as Anatomy,g as AnatomyFormulation,r as AnatomyOpen,l as Formulation,m as Ideas,c as OpenAndClose,p as Playground,d as Regulatory,Ne as __namedExportsOrder,Le as default};
