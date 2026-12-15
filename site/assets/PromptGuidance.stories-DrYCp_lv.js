import{j as t,r as A}from"./iframe-C9cf-w0u.js";import{B as O}from"./button-CQ63KTFi.js";import{P as x}from"./PromptGuidePopUp-C2o-9PvJ.js";import{R as f,I as w,F as v}from"./RegulatoryPlaybook-D98-s0-g.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B_DAoVMs.js";import"./useRender-yNoMn6AN.js";import"./useRenderElement-Zvaqxior.js";import"./Indicator-CItzkBsO.js";import"./cn-a2cGjBH1.js";import"./Button-CLdYgmad.js";import"./useButton-PoXV5sUx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CRSTQx_I.js";import"./createLucideIcon-DY0u1_Rk.js";import"./composed-typography-CdOc8Ojg.js";import"./Typography-C3oGslVN.js";import"./tooltip-ClS9f0rr.js";/* empty css                 */import"./overlay-anchored-DzqSlQdA.js";import"./numeric-defaults-C7jthEVo.js";import"./TooltipProvider-BiZMVB8Z.js";import"./ReactStore-B-XB5TZ-.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B9khEa39.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./useAnimationFrame-CfKrdLZm.js";import"./useOnMount-Doidugi8.js";import"./useTimeout-p4W3nE0m.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./store-G_Cd1I7x.js";import"./useValueAsRef-BvJk970x.js";import"./useBaseUiId-CIt-yzM5.js";import"./safePolygon-CI9jh4Qo.js";import"./useFocus-BW8Ni4bL.js";import"./usePopupHandleStore-CHHfOHM0.js";import"./FloatingPortalLite-TarZojBY.js";import"./usePositioner-Cqq7RkNY.js";import"./DirectionContext-C322lPPs.js";import"./as-child-button-CYyweNof.js";import"./overlay-events-DcmF_br9.js";/* empty css                            */import"./PopoverPopup-InSSmeGe.js";import"./useTriggerFocusGuards-CR4KkgSs.js";import"./useOpenInteractionType-CuYylkTt.js";import"./useValueChanged-CNNkQZ8d.js";import"./inertValue-sY_AGGYa.js";import"./useTriggerSwitchTransition-OtcxEoIa.js";import"./useAnchoredPopupScrollLock-Cbp0URBG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-doA_nveq.js";import"./PreviewCardPopup-3vIVPo14.js";import"./use-group-length-Cxc-4BLF.js";import"./useTranslation-Ci4CigWo.js";import"./sparkle-BnzIuO1x.js";import"./composed-trigger-GkLzlwLu.js";import"./index-D5uRsrrx.js";import"./badge-BvZxg7wW.js";import"./x-5zXHu5Rg.js";import"./accordion-dLKUGNHm.js";import"./accordion-CLjfKn9S.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DdqorZ7n.js";import"./useControlled-BlFvySRr.js";import"./CompositeList-DtblwYfT.js";import"./useCompositeListItem-CC3Pikzh.js";import"./useCollapsiblePanel-DwNLw_In.js";import"./chevron-down-CRZBky9B.js";import"./alert-BoamEX7I.js";import"./circle-alert-de98BPpn.js";import"./button-Dtq7eBGb.js";import"./indicator-D55vlbhT.js";import"./cn-M6QGW1UD.js";import"./info-cHtLEhH-.js";import"./dialog-C6Ip-Nja.js";/* empty css               */import"./DialogRoot-i9Ofrv59.js";import"./DialogTrigger-C7a0JBeC.js";const{expect:n,userEvent:r,waitFor:T,within:y}=__STORYBOOK_MODULE_TEST__;function k({guide:o,initialOpen:a=!1}){const[e,i]=A.useState(a);return t.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[t.jsx(O,{onClick:()=>i(!0),children:"Open guidance"}),t.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:e?"Open":"Closed"}),o==="prompt"&&t.jsx(x,{open:e,onOpenChange:i}),o==="formulation"&&t.jsx(v,{open:e,onOpenChange:i}),o==="ideas"&&t.jsx(w,{open:e,onOpenChange:i}),o==="regulatory"&&t.jsx(f,{open:e,onOpenChange:i})]})}const lt={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:k,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:v,IdeasPlaybook:w,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and the package Dialog. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
Each source accepts controlled open and onOpenChange. The host owns visibility and placement. The dialog and its backdrop mount inside the opening AI panel or Home surface. A large dialog fits within that host and scrolls its long content internally. Prompt guidance is a static role/task/context/reasoning/output/conditions reference; the playbooks use their real accordions, with Formulation initially opening Start here. Their different authored content is retained, not rewritten as story data.`,`### Interaction boundaries
Both Close buttons and Escape dismiss the dialog and return focus. The three playbooks also close when their own backdrop is pressed. The Prompt Guide closes only by an explicit action. The named footer Close action is exercised below. Formulation's copy-prompt actions depend on browser clipboard permission and are not exercised here.`].join(`

`)}}}},b=async({canvasElement:o,args:a})=>{const e=y(o);if(await r.click(e.getByRole("button",{name:"Open guidance"})),await n(e.getByLabelText("Guidance state")).toHaveTextContent("Open"),a.guide==="formulation"||a.guide==="regulatory"){const i=a.guide==="formulation"?"Create New Recipe":"Regulatory Question";await r.click(e.getByRole("button",{name:i})),await T(async()=>{const h=e.getByRole("note");await n(h).toHaveAttribute("data-variant","warning"),await n(h.querySelector(":scope > svg")).toHaveAttribute("aria-hidden","true"),await n(y(h).getByRole("list")).toBeVisible()})}await r.click(e.getAllByRole("button",{name:"Close"}).slice(-1)[0]),await n(e.getByLabelText("Guidance state")).toHaveTextContent("Closed")},p={args:{initialOpen:!0},parameters:{docs:{story:{inline:!1,height:800},description:{story:"The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."}}},play:async()=>{await T(()=>n(y(document.body).getByRole("dialog")).toBeVisible())}},c={play:b},l={args:{guide:"formulation"},play:b},m={args:{guide:"ideas"},play:async({canvasElement:o})=>{const a=y(o);await r.click(a.getByRole("button",{name:"Open guidance"}));const e=a.getByRole("button",{name:"Ideas Assistant"});await r.click(e),await n(e).toHaveAttribute("aria-expanded","true"),await n(a.getByText("Try asking:")).toBeVisible(),await r.click(a.getAllByRole("button",{name:"Close"}).slice(-1)[0])}},d={args:{guide:"regulatory"},play:b},u={render:o=>t.jsxs("div",{children:[t.jsxs("ol",{children:[t.jsx("li",{children:"The host trigger owns controlled visibility."}),t.jsx("li",{children:"The package Dialog supplies the dialog title, named icon close, focus containment and Escape restoration."}),t.jsx("li",{children:"The guidance content keeps its accordions and copy-prompt actions. Formulation and Regulatory tips use a warning Alert with a decorative Info icon and a list of tips."}),t.jsx("li",{children:"The footer provides a persistent Close action."})]}),t.jsx(k,{...o})]})},s={args:{initialOpen:!0}},g={args:{initialOpen:!0,guide:"formulation"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
    await waitFor(() => expect(within(document.body).getByRole("dialog")).toBeVisible());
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
          The package Dialog supplies the dialog title, named icon close, focus
          containment and Escape restoration.
        </li>
        <li>
          The guidance content keeps its accordions and copy-prompt actions.
          Formulation and Regulatory tips use a warning Alert with a decorative
          Info icon and a list of tips.
        </li>
        <li>The footer provides a persistent Close action.</li>
      </ol>
      <PromptGuidanceExample {...args} />
    </div>
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  }
}`,...s.parameters?.docs?.source},description:{story:"Anatomy renders the actual controlled panel, without a synthetic screenshot or authored play.",...s.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true,
    guide: "formulation"
  }
}`,...g.parameters?.docs?.source}}};const mt=["Playground","OpenAndClose","Formulation","Ideas","Regulatory","Anatomy","AnatomyOpen","AnatomyFormulation"];export{u as Anatomy,g as AnatomyFormulation,s as AnatomyOpen,l as Formulation,m as Ideas,c as OpenAndClose,p as Playground,d as Regulatory,mt as __namedExportsOrder,lt as default};
