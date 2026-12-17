import{r as v,j as r}from"./iframe-DEU6feR7.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CA0H73A-.js";import{B}from"./button-CwlFlhWy.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-B3z5V1-L.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-APoGa0jT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Ca9RT6Zt.js";import"./dialog-DiFke3DD.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-ozirHpCM.js";import"./overlay-events-CjY9gDdt.js";import"./as-child-button-CGDEOOkb.js";import"./AlertDialogTrigger-CPxV_ViH.js";import"./DialogTrigger-BfWLrjw0.js";import"./useIsoLayoutEffect-eFirgy1f.js";import"./useRenderElement-BkwgBjv5.js";import"./useOpenInteractionType-UZayOyL5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BK4yzbXL.js";import"./useOnMount-BTQSj1vw.js";import"./useAnimationFrame-DpZaAVFN.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-m4hFJkwo.js";import"./index-BhTKgOFO.js";import"./index-ClDh2sqE.js";import"./reason-parts-By99HkhO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CZnoxNM6.js";import"./with-selector-oBD7t6M3.js";import"./useValueAsRef-D9Z_UHGo.js";import"./FloatingRootStore-BplwVm67.js";import"./useOpenChangeComplete-BU5jD-gp.js";import"./useTransitionStatus-DId1IvSK.js";import"./useValueChanged-BL5XN7TM.js";import"./store-Bddl6mZE.js";import"./useButton-D0JKX7xW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CQKxJGPl.js";import"./composite-DrRmP47D.js";import"./inertValue-Bqx8g4DU.js";import"./usePopupHandleStore-C5w3HJGQ.js";import"./DialogRoot-BAYNF-f2.js";import"./x-ClgjhVfN.js";import"./createLucideIcon-BWTJZ1Gi.js";import"./popover-InEmg0g2.js";import"./overlay-anchored-D3Ye2QGr.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-DRXmz2JE.js";import"./useRender-B8yt_rVq.js";import"./TooltipProvider-DiV8j4_e.js";import"./safePolygon-DowsUfG4.js";import"./useFocus-LBq6XVRl.js";import"./FloatingPortalLite-BwNgVSpq.js";import"./usePositioner-BwnjFPP8.js";import"./DirectionContext-DcBZpP7w.js";import"./PopoverPopup-DCMM0obU.js";import"./useTriggerFocusGuards-Ds_QhdBH.js";import"./useTriggerSwitchTransition-DddBwnwN.js";import"./useAnchoredPopupScrollLock-CKneUYSC.js";import"./ToolbarRootContext-YKn-vOBb.js";import"./PreviewCardPopup-CSKbHtxl.js";import"./use-group-length-DDVR2jUw.js";import"./thumbs-up-ausBKLkr.js";import"./ban-hjvrpgOx.js";import"./index-B8k91cqS.js";import"./Indicator-DH0TNpPd.js";import"./Button-DnB8FwQv.js";import"./loader-circle-Co85YF5g.js";import"./index-BQtWxsvZ.js";import"./helpers-DW7oXF9F.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Co9ACb2-.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CCir9bRQ.js";import"./scale-CxoX7yjY.js";import"./flask-conical-7Ebeho_S.js";import"./square-pen-cCgG-YZm.js";import"./index-BdxQb8yR.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};
