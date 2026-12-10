import{r as v,j as r}from"./iframe-5IYIHtNU.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CMWGhE9I.js";import{B}from"./button-CJxfPcnc.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-BQUxdngL.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BfZSNUVu.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Ihiu2T-Z.js";import"./dialog-B-3HH4WO.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-LIS0Q7T1.js";import"./overlay-events-CfBfE_sY.js";import"./as-child-button-BesUrLVe.js";import"./AlertDialogTrigger-DNn1lZI3.js";import"./DialogTrigger-BUm9atcv.js";import"./useIsoLayoutEffect-CX8mjKUd.js";import"./useRenderElement-C-dllOPF.js";import"./useOpenInteractionType-CIXqar07.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-eEcWc5Tu.js";import"./useOnMount-BTNjBBHR.js";import"./useAnimationFrame-QpD_WMCt.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CfoSCCcH.js";import"./index-BXbg8b4M.js";import"./index-Vpo3tMQB.js";import"./reason-parts-EkVY7cXm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D3cncxMi.js";import"./with-selector-Dvjg9qvS.js";import"./useValueAsRef-7m00vDeO.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D_Rm1To1.js";import"./useOpenChangeComplete-D9EMEy8Y.js";import"./useTransitionStatus-CV_rUu7j.js";import"./useValueChanged-DMSoerqt.js";import"./store-CnHKYqFE.js";import"./useButton-DOJY57Jv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Bv8Qdtrh.js";import"./composite-DrRmP47D.js";import"./inertValue-CskU5aEM.js";import"./usePopupHandleStore-DK5uOq25.js";import"./DialogRoot-CTPmSDAw.js";import"./x-D-u_1Q_a.js";import"./createLucideIcon-t7kCE7r_.js";import"./popover-eee4wqEo.js";import"./overlay-anchored-p5lP2tfx.js";import"./numeric-defaults-CEb0hA8-.js";import"./slot-DaCJbMgb.js";import"./useRender-AcY_QFhU.js";import"./TooltipProvider-DhVhMRi3.js";import"./safePolygon-B_XUb4fj.js";import"./useFocus-B2NdjEDA.js";import"./FloatingPortalLite-oKHfZ1Kk.js";import"./usePositioner-CGuB5EDq.js";import"./DirectionContext-CxSFyTcA.js";import"./PopoverPopup-C-jKPXk3.js";import"./useTriggerFocusGuards-BKAQJSSD.js";import"./useTriggerSwitchTransition-Bu9X7aY5.js";import"./useAnchoredPopupScrollLock-Ds8hvZAS.js";import"./ToolbarRootContext-YBRMCMbK.js";import"./PreviewCardPopup-DX2fWEnN.js";import"./use-group-length-JX_19Woy.js";import"./thumbs-up-BT_QSx8S.js";import"./ban-BUNRPvhB.js";import"./index-B8k91cqS.js";import"./Indicator-ClBpBjzM.js";import"./Button-C-4AC3yG.js";import"./loader-circle-CyxEi9BL.js";import"./index-BQtWxsvZ.js";import"./helpers-BLEINTZ8.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DmTBFHxm.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DHlJRT81.js";import"./scale-B_BjfhEa.js";import"./flask-conical-BszrJyCj.js";import"./square-pen-C922n1x9.js";import"./index-kQJUibmS.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
