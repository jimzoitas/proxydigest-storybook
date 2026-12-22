import{r as v,j as r}from"./iframe-C9kyDLak.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-C6TPjirh.js";import{B}from"./button-DmAYVjez.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-B0WGU0lO.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-VRImAirV.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DI9XXRw1.js";import"./dialog-BLkI-zfH.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DctQnZBp.js";import"./overlay-events-Dei4ihli.js";import"./as-child-button-BlwIw7Yq.js";import"./AlertDialogTrigger-Dmr7VZ-U.js";import"./DialogTrigger-HESIleOa.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./useRenderElement-BV_AmwIZ.js";import"./useOpenInteractionType-1l4PYFNY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-UlYdhenw.js";import"./useOnMount-C6c1ulyM.js";import"./useAnimationFrame-F7KqrRKg.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CelJSSQw.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./reason-parts-wLgSaeYG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./useTransitionStatus-cpNJ4szW.js";import"./useValueChanged-SpsJ_4E-.js";import"./store-B0yV-_UQ.js";import"./useButton-CxKxErws.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-8DMnT8Xl.js";import"./composite-DrRmP47D.js";import"./inertValue-DU7XpTPs.js";import"./usePopupHandleStore-BGYINiFi.js";import"./DialogRoot-Bw3v8L6V.js";import"./x-BliQdbMT.js";import"./createLucideIcon-BILgxSsM.js";import"./popover-CNqECyZL.js";import"./overlay-anchored-up8ALpai.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-Bi1snk5R.js";import"./useRender-CmXNS3QQ.js";import"./TooltipProvider-BLACu6P5.js";import"./safePolygon-BM8XI0bK.js";import"./useFocus-5Jw0WjqY.js";import"./FloatingPortalLite-BYNWCx72.js";import"./usePositioner-DjPWyEAe.js";import"./DirectionContext-DpBnrGfh.js";import"./PopoverPopup-DFc8m11E.js";import"./useTriggerFocusGuards-Czh6Zh5T.js";import"./useTriggerSwitchTransition-CaK9Bj1R.js";import"./useAnchoredPopupScrollLock-DyNFOU0x.js";import"./ToolbarRootContext-BoQ_ZN3e.js";import"./PreviewCardPopup-w-6oTZuL.js";import"./use-group-length-BFQXtP6n.js";import"./thumbs-up-CCpj-QnY.js";import"./ban-CXDfqQpR.js";import"./index-B8k91cqS.js";import"./Indicator-CEU2MtLn.js";import"./Button-Cm3vApSL.js";import"./loader-circle-ujIf63bL.js";import"./index-BQtWxsvZ.js";import"./helpers-CXxjbWm8.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-B_hxw5i9.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BIakzeGM.js";import"./scale-CtfM4JKe.js";import"./flask-conical-Mu9oFaVc.js";import"./square-pen-Cg5y1G3M.js";import"./index-DFU9QEBy.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
