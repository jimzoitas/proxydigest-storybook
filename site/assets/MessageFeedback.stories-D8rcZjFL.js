import{r as v,j as r}from"./iframe-BaLKXTVZ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-D77uEdsg.js";import{B}from"./button-B92hx1v6.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-BWucawYV.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-u31tkabw.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DAzN0_gb.js";import"./dialog-Cniqkpo8.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DXy-fPsj.js";import"./overlay-events-BmoaQhMf.js";import"./as-child-button-BRaJkXM5.js";import"./AlertDialogTrigger-CZFdJ77g.js";import"./DialogTrigger-4XJkloeA.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./useRenderElement-DAEH321m.js";import"./useOpenInteractionType-r5bWtnQh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Cl7n1FGb.js";import"./useOnMount-CcAT8FYF.js";import"./useAnimationFrame-B_VK79Jr.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-usIxXWEr.js";import"./index-BJYDNYpJ.js";import"./index-Br2N4uY4.js";import"./reason-parts-C-b8wyME.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DKOM7p2G.js";import"./with-selector-ClWjYI3R.js";import"./useValueAsRef-LzBOYc3a.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-gPLiuk2V.js";import"./useOpenChangeComplete-fLRC01VO.js";import"./useTransitionStatus-CLJOv6ZZ.js";import"./useValueChanged-DBQCBTJI.js";import"./store-D-ey7KI0.js";import"./useButton-4nJwHHGe.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CDQFHEGJ.js";import"./composite-DrRmP47D.js";import"./inertValue-NJw3_b3K.js";import"./usePopupHandleStore-_vXMp92a.js";import"./DialogRoot-Uu9fy416.js";import"./x-Dag6_9tZ.js";import"./createLucideIcon-DNtxnA9F.js";import"./popover-D8xNuN3d.js";import"./overlay-anchored-BtgyVylC.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-Bs3gdIOy.js";import"./useRender-o7cvgOlP.js";import"./TooltipProvider-DG4KLwwF.js";import"./safePolygon-Ddrgy5sc.js";import"./useFocus-BYFBkbqC.js";import"./FloatingPortalLite-CqBjlaBj.js";import"./usePositioner-cskJTQPz.js";import"./DirectionContext-DtHgm1Oz.js";import"./PopoverPopup-CyxHzk18.js";import"./useTriggerFocusGuards-1FE1DkFb.js";import"./useTriggerSwitchTransition-WZ8_fuAX.js";import"./useAnchoredPopupScrollLock-FFng4Ity.js";import"./ToolbarRootContext-BlWZcWLR.js";import"./PreviewCardPopup-ZMVC2bTf.js";import"./use-group-length-BSKxsxdC.js";import"./thumbs-up-DVGDBPwd.js";import"./ban-j6O8NwSp.js";import"./index-B8k91cqS.js";import"./Indicator-B05hsvKN.js";import"./Button-B4fDcdFw.js";import"./loader-circle-iJ-0sdHe.js";import"./index-BQtWxsvZ.js";import"./helpers-C6jC0eGJ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Ddcxpsl8.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BWg9d3tg.js";import"./scale-SUPh0i9x.js";import"./flask-conical-DOffW3Z1.js";import"./square-pen-BpSv7FyM.js";import"./index-DWb9dKIk.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
