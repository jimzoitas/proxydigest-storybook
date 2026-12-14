import{r as v,j as r}from"./iframe-cUeDJAr2.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-wLOl8-fs.js";import{B}from"./button-BB7pGImu.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-Bbk0o-dD.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CZ5voe8h.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-YqEf6Oiy.js";import"./dialog-C2Dm7j-Z.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CumrJMHc.js";import"./overlay-events-IBEdX7F4.js";import"./as-child-button-DBIgWdsV.js";import"./AlertDialogTrigger-CbtRY1cQ.js";import"./DialogTrigger-CdlEHtIP.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./useRenderElement-DNbPAAoI.js";import"./useOpenInteractionType-Dul1TFiM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DexAlhkd.js";import"./useOnMount-D4k0xYOx.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-dSll8RvR.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./reason-parts-B_gu3GQp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C_sFRVaS.js";import"./with-selector-CE_dftTa.js";import"./useValueAsRef-B6OAFcUn.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CPkGuuNc.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./useTransitionStatus-BjoSMSyW.js";import"./useValueChanged-CH_4Av-C.js";import"./store-C3GQbM0i.js";import"./useButton-30pBve5G.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DQRWrl4_.js";import"./composite-DrRmP47D.js";import"./inertValue-Bx39I5HF.js";import"./usePopupHandleStore-BGwXFo5L.js";import"./DialogRoot-BFIgjCdO.js";import"./x-gfPbdyGl.js";import"./createLucideIcon-DCsXxUry.js";import"./popover-D_7inwi2.js";import"./overlay-anchored-DPXtjqG5.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-Y70U-CMB.js";import"./useRender-CxL-d4V7.js";import"./TooltipProvider-DtrANTTz.js";import"./safePolygon-CYnsCWJI.js";import"./useFocus-5l3zUP2a.js";import"./FloatingPortalLite-B_b8JIPy.js";import"./usePositioner-Df8_mUkM.js";import"./DirectionContext-DHzQF5c-.js";import"./PopoverPopup-Bwudxwyb.js";import"./useTriggerFocusGuards-BNcXYlnn.js";import"./useTriggerSwitchTransition-BNygYUuC.js";import"./useAnchoredPopupScrollLock-DJYLQ-cl.js";import"./ToolbarRootContext-Bc7MKHk1.js";import"./PreviewCardPopup-DcUaY3xP.js";import"./use-group-length-DSjnfHPl.js";import"./thumbs-up-Bh9a3AmJ.js";import"./ban-1Y5BDBQD.js";import"./index-B8k91cqS.js";import"./Indicator-BbYi3nk6.js";import"./Button-Dfw5bQCY.js";import"./loader-circle-BmsJM-Vn.js";import"./index-BQtWxsvZ.js";import"./helpers-CFTShGO1.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C1EQn6xM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-3RbKs2wL.js";import"./scale-D6uK9lzj.js";import"./flask-conical-Bdu18CU4.js";import"./square-pen-AKFB_sQ-.js";import"./index-BaUW4kHG.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
