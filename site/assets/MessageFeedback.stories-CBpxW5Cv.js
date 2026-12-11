import{r as v,j as r}from"./iframe-XsTk5F-n.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BeY7rX3N.js";import{B}from"./button-DxLOpFVl.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-CMgGByaZ.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CZ10_2ff.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-8vR6QQ4K.js";import"./dialog-Ba9JEwhz.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CCpeu8g7.js";import"./overlay-events-Dmce-8f1.js";import"./as-child-button-DOFRmE8M.js";import"./AlertDialogTrigger-DTrsEEZQ.js";import"./DialogTrigger-C01LFbLj.js";import"./useIsoLayoutEffect-CirTU0n9.js";import"./useRenderElement-BGum_07c.js";import"./useOpenInteractionType-BsiT_L9X.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BZgI-gHG.js";import"./useOnMount-CrP3Y-1O.js";import"./useAnimationFrame-Dxhq4hUK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BX2DiXwg.js";import"./index-3_0ffx3W.js";import"./index-CEK8MzIC.js";import"./reason-parts-B4Df-Ks3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-eOoa38Q3.js";import"./with-selector-Yb1uLbqL.js";import"./useValueAsRef-C7nh55wq.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cx7Mfkfm.js";import"./useOpenChangeComplete-QeLdDpzL.js";import"./useTransitionStatus-nXfd3m1d.js";import"./useValueChanged-BcGDfJJN.js";import"./store-Dg41Yprp.js";import"./useButton-BcCgx7BY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-SxLnJoyx.js";import"./composite-DrRmP47D.js";import"./inertValue-D27p_Oxp.js";import"./usePopupHandleStore-BhOop2ts.js";import"./DialogRoot-XJF7QMkH.js";import"./x-DQUlPVOX.js";import"./createLucideIcon-D1NMEdAH.js";import"./popover-C6rtwlXu.js";import"./overlay-anchored-QA24R71l.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-vUrsUSNn.js";import"./useRender-D7VMPl2X.js";import"./TooltipProvider-DZPuNQcl.js";import"./safePolygon-BeQFn2pr.js";import"./useFocus-BUhOKrFV.js";import"./FloatingPortalLite-DquPXdWS.js";import"./usePositioner-BU32Sutm.js";import"./DirectionContext-BFLsdKG4.js";import"./PopoverPopup-9shvmovz.js";import"./useTriggerFocusGuards-EnFce5VX.js";import"./useTriggerSwitchTransition-LRM53nZm.js";import"./useAnchoredPopupScrollLock-B_L2-exP.js";import"./ToolbarRootContext-BSiIzAtR.js";import"./PreviewCardPopup-J1x29Qvy.js";import"./use-group-length-C7as1xhD.js";import"./thumbs-up-CYivHplO.js";import"./ban-CRtAueyI.js";import"./index-B8k91cqS.js";import"./Indicator-CtcnpDoH.js";import"./Button-D8a-_KUM.js";import"./loader-circle-CB1YlFGL.js";import"./index-BQtWxsvZ.js";import"./helpers-C7YcZP68.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CWl3Lm4-.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BXC4Sh7R.js";import"./scale-BoBdUUVC.js";import"./flask-conical-6EUiwj7E.js";import"./square-pen-D0OtiBxh.js";import"./index-Bac9TR_P.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
