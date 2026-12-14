import{r as v,j as r}from"./iframe-B0dnxg95.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DpR26vz7.js";import{B}from"./button-CEPx8x9Y.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-D48ltecP.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BFYd-n4e.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CsdtDuUE.js";import"./dialog-B5-J0V8G.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C26jlNic.js";import"./overlay-events-BVXS_hWy.js";import"./as-child-button-p-UcbVE6.js";import"./AlertDialogTrigger-ChnagpKJ.js";import"./DialogTrigger-C-WQP151.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./useRenderElement-Bb3Qg_j3.js";import"./useOpenInteractionType-BpxN-5Wa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CNDi_50O.js";import"./useOnMount-CcKmkGRr.js";import"./useAnimationFrame-Cog-6ru2.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-wKQq4lmZ.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./reason-parts-BC1bOfl3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CbP3mqPb.js";import"./with-selector-BzqyR66D.js";import"./useValueAsRef-bldhe-WH.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DAafvjzp.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./useTransitionStatus-DMaEG2l5.js";import"./useValueChanged-B6lujmvI.js";import"./store-DWolEDNL.js";import"./useButton-Djyzxebc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DjidA0ov.js";import"./composite-DrRmP47D.js";import"./inertValue-B4clGGSY.js";import"./usePopupHandleStore-BCK1EQDH.js";import"./DialogRoot-quFiBpaR.js";import"./x-CXZrWIWl.js";import"./createLucideIcon-CrsPa8Pl.js";import"./popover-gL1YtKAq.js";import"./overlay-anchored-_7bkznzq.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-dlNF2Vgp.js";import"./useRender-D7GJ-Ukh.js";import"./TooltipProvider-BacZPPfD.js";import"./safePolygon-Da-1fpXQ.js";import"./useFocus-jHgCngTI.js";import"./FloatingPortalLite-CJ67jbYD.js";import"./usePositioner-BTLGjbJl.js";import"./DirectionContext-Jsf1sgwQ.js";import"./PopoverPopup-Z4xUOAim.js";import"./useTriggerFocusGuards-Bp-V7DZO.js";import"./useTriggerSwitchTransition-B1gI4X4v.js";import"./useAnchoredPopupScrollLock-qCuLuYiD.js";import"./ToolbarRootContext-U2Wp2pKe.js";import"./PreviewCardPopup-DabrEIT4.js";import"./use-group-length-B_8g1a2F.js";import"./thumbs-up-RplqtsNc.js";import"./ban-Ckwe2puc.js";import"./index-B8k91cqS.js";import"./Indicator-DQ5ca-Ri.js";import"./Button-BWfApVVf.js";import"./loader-circle-BKrlqUpd.js";import"./index-BQtWxsvZ.js";import"./helpers-CO1IjfMR.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Dx73SATa.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C2-QblpE.js";import"./scale-XcY4l_ye.js";import"./flask-conical-DVIOLAoN.js";import"./square-pen-u2OPCyYG.js";import"./index-CJ0AXS71.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const dt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,dt as __namedExportsOrder,mt as default};
