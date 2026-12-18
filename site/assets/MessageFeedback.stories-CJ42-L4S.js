import{r as v,j as r}from"./iframe-Dmyngb4V.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CbOhanPF.js";import{B}from"./button-8Rsx6FWy.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DI5ug3_2.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-C7nKL7cc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CwdOzmyO.js";import"./dialog-DrSZOl7G.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-mvlZDBVT.js";import"./overlay-events-BuSfbj35.js";import"./as-child-button-CSkEu_NV.js";import"./AlertDialogTrigger-DrxvN2rN.js";import"./DialogTrigger-Cib8rYZf.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./useRenderElement-B1YAQvgS.js";import"./useOpenInteractionType-C1_ULxCe.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-XQb_tROR.js";import"./useOnMount-BpUexqoz.js";import"./useAnimationFrame-B5uLvDAm.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-LDacODwM.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./reason-parts-Du4czrXG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-ZQ_yBXiM.js";import"./with-selector-CWTQEFPA.js";import"./useValueAsRef-CUrVVf3V.js";import"./FloatingRootStore-DpEmV2YM.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./useTransitionStatus-scB9qa2X.js";import"./useValueChanged-Bya6pv8p.js";import"./store-DFRJqBcJ.js";import"./useButton-QOnxzq6X.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-1t8gcawr.js";import"./composite-DrRmP47D.js";import"./inertValue-C659g-sp.js";import"./usePopupHandleStore-Bte6ha46.js";import"./DialogRoot-DaVR1q1I.js";import"./x-BmKyvWml.js";import"./createLucideIcon-JdDLLUQY.js";import"./popover-DgsilohO.js";import"./overlay-anchored-Dv9reLCi.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BBu7yhpm.js";import"./useRender-ahbmlYll.js";import"./TooltipProvider-CGjAFkxb.js";import"./safePolygon-CfyvACTU.js";import"./useFocus-BMCLtAJE.js";import"./FloatingPortalLite-CoC1YkYs.js";import"./usePositioner-DU6me53k.js";import"./DirectionContext-DtFFlKuG.js";import"./PopoverPopup-DGGylR9F.js";import"./useTriggerFocusGuards-Nt9opNXS.js";import"./useTriggerSwitchTransition-CFZ7ycwa.js";import"./useAnchoredPopupScrollLock-pbc0ZIcH.js";import"./ToolbarRootContext-CgTmpuEl.js";import"./PreviewCardPopup-BoS95jPy.js";import"./use-group-length-72WJilOj.js";import"./thumbs-up-DdUPRLrT.js";import"./ban-BnjHfl6V.js";import"./index-B8k91cqS.js";import"./Indicator-D4U0rih2.js";import"./Button-C_neze80.js";import"./loader-circle-DNIKrxMG.js";import"./index-BQtWxsvZ.js";import"./helpers-Cs0VyRVm.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-B3RtcLPF.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CFMPwjHh.js";import"./scale-BQRsXhUE.js";import"./flask-conical-CuPa7-Vl.js";import"./square-pen-CBrXyBIE.js";import"./index-B41YE5wy.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
