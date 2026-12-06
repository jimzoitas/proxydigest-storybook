import{r as v,j as r}from"./iframe-C5hSGEMd.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DJyqyGYL.js";import{B}from"./button-B9HOJWHP.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-BOG8Ea1Y.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DxIA5f9_.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Ba5TFD05.js";import"./dialog-DINa7keD.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-B61eI6nI.js";import"./overlay-events-B5uNlakC.js";import"./as-child-button-dfG98QUR.js";import"./AlertDialogTrigger-BQ7Xcf_t.js";import"./DialogTrigger-BTzS0bzV.js";import"./useIsoLayoutEffect-sf6Ri0Ko.js";import"./useRenderElement-91sbfstb.js";import"./useOpenInteractionType-td8pbZZB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DG2CBzix.js";import"./useOnMount-BXKNotY5.js";import"./useAnimationFrame-DC8BapJk.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-ZmOVDXYN.js";import"./index-vjK8kq8c.js";import"./index-DyeoQha9.js";import"./reason-parts-DuWnTpOt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DgR67neW.js";import"./with-selector-BA9pvVkn.js";import"./useValueAsRef-0coIDrWx.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-1LxXjCm2.js";import"./useOpenChangeComplete-Bb1ETHw5.js";import"./useTransitionStatus-bt27XNFw.js";import"./useValueChanged-CwexUIyj.js";import"./store-BdbGoYlY.js";import"./useButton-BrW_urCb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DdbpgcLp.js";import"./composite-DrRmP47D.js";import"./inertValue-CsRENXiM.js";import"./usePopupHandleStore-fLs6yxxb.js";import"./DialogRoot-B6WbXLPQ.js";import"./x-Ba9pZCqh.js";import"./createLucideIcon-C-mYzgRz.js";import"./popover-6XrAOTU4.js";import"./overlay-anchored-BoBW_I4X.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-2HwsrXjU.js";import"./useRender-D19_TQd8.js";import"./TooltipProvider-BQ7woYMx.js";import"./safePolygon-DM3oE8uk.js";import"./useFocus-C2RIS6nG.js";import"./FloatingPortalLite-BzzZgH03.js";import"./usePositioner-DXi6UpkT.js";import"./DirectionContext-CtSI8MIl.js";import"./PopoverPopup-oCq594wR.js";import"./useTriggerFocusGuards-D2bUOQUV.js";import"./useTriggerSwitchTransition-9h5uRydJ.js";import"./useAnchoredPopupScrollLock-nZ4kqLD0.js";import"./ToolbarRootContext-D1JuoYcv.js";import"./PreviewCardPopup-CC7OOk0n.js";import"./use-group-length-CwMQg-P5.js";import"./thumbs-up-DNSFiLKP.js";import"./ban-DO613Bed.js";import"./index-B8k91cqS.js";import"./Indicator-BB3hNJCf.js";import"./Button-2GwTIXBd.js";import"./loader-circle-Cqm_t5cU.js";import"./index-BQtWxsvZ.js";import"./helpers-DV5butm0.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-okWT-gZu.js";import"./schemas-C5jySIcZ.js";import"./scale-_OoAGDtv.js";import"./flask-conical-7zIFdEvj.js";import"./square-pen-BoIKT_03.js";import"./index-4cH5fZTC.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const ct={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const pt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,pt as __namedExportsOrder,ct as default};
