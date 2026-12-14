import{r as v,j as r}from"./iframe-DjqVkIGm.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-278cXDcJ.js";import{B}from"./button-CqVONHFh.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-C_waRHVJ.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CJhnQsDH.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BWxx9Bl3.js";import"./dialog-yqcn2mKF.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BGjbCntu.js";import"./overlay-events-DSrV8n4w.js";import"./as-child-button-CrTUhggt.js";import"./AlertDialogTrigger-u4w2BvNp.js";import"./DialogTrigger-lMnK61-h.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./useRenderElement-U_wjagRk.js";import"./useOpenInteractionType-YOybJBlw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-B4wAF9xm.js";import"./useOnMount-DHidAWzD.js";import"./useAnimationFrame-BpTrMx31.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CyrAO9ma.js";import"./index-DZECthBy.js";import"./index-Dwiwsi9P.js";import"./reason-parts-CRI5ejSJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cas6M3Af.js";import"./with-selector-BeQqAkkP.js";import"./useValueAsRef-CI0Rt5Hp.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DEW4EcX1.js";import"./useOpenChangeComplete-HnBiRmoV.js";import"./useTransitionStatus-CrKzSSHL.js";import"./useValueChanged-BQEGzuuh.js";import"./store-B0x9P7GC.js";import"./useButton-4NjYlnvQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B3pu0KQR.js";import"./composite-DrRmP47D.js";import"./inertValue-ik1_vw6T.js";import"./usePopupHandleStore-C7aqjlX8.js";import"./DialogRoot-Bs37NFsl.js";import"./x-CdQNQcs2.js";import"./createLucideIcon-DKsQdsZT.js";import"./popover-CzWkQZVD.js";import"./overlay-anchored-csP47GJP.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-CbzBOEmY.js";import"./useRender-BscGWCka.js";import"./TooltipProvider-D7uTKanJ.js";import"./safePolygon-Dbssx7yi.js";import"./useFocus-Dd4wQRFb.js";import"./FloatingPortalLite-B85f3kC2.js";import"./usePositioner-C6qyOxON.js";import"./DirectionContext-wrkiSe6i.js";import"./PopoverPopup-RTw_goGH.js";import"./useTriggerFocusGuards-CmY_sQ5t.js";import"./useTriggerSwitchTransition-CzTWpQhU.js";import"./useAnchoredPopupScrollLock-BXboOwWU.js";import"./ToolbarRootContext-BBV73ltW.js";import"./PreviewCardPopup-BSOTsN7k.js";import"./use-group-length-Ac-tZufj.js";import"./thumbs-up-Au8hbwpZ.js";import"./ban-UuTo5jNz.js";import"./index-B8k91cqS.js";import"./Indicator-D9zdcYyF.js";import"./Button-Defi7ezp.js";import"./loader-circle-DOjtDl9A.js";import"./index-BQtWxsvZ.js";import"./helpers-cot5O3aF.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C7nkapK0.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-kjjcn8CI.js";import"./scale-C59qVOCD.js";import"./flask-conical-V5_ozSnd.js";import"./square-pen-CPQMW4N4.js";import"./index-fsksvWWx.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
