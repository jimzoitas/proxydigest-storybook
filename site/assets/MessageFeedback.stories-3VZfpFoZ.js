import{r as v,j as r}from"./iframe-D0xNt0SJ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DGeqY0zI.js";import{B}from"./button-BDQlDLCW.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DUK8to4Z.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-B6c1Ild9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CT79BtNC.js";import"./dialog-H_wIJ8k1.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DqggXnjW.js";import"./overlay-events-CfSTpcEX.js";import"./as-child-button-C-bMkl1s.js";import"./AlertDialogTrigger-DLRfIde8.js";import"./DialogTrigger-BbTu5Iqg.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./useRenderElement-D9GLNK89.js";import"./useOpenInteractionType-C66DeriJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BxdbtGE3.js";import"./useOnMount-CfbaswBk.js";import"./useAnimationFrame-CocdTabW.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DAxdj1Np.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./reason-parts-DmjD0NLx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D7PrDDmj.js";import"./with-selector-DkOoq3Nq.js";import"./useValueAsRef-B-6A0nWU.js";import"./FloatingRootStore-BSdvZbaU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./useTransitionStatus-CsnvVUWz.js";import"./useValueChanged-C1GUkxA2.js";import"./store-CZgHIwqD.js";import"./useButton-CT0PrBrU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-D16seD9D.js";import"./composite-DrRmP47D.js";import"./inertValue-Bl_EIbOx.js";import"./usePopupHandleStore-jFTB02BH.js";import"./DialogRoot-Cdp1jxuJ.js";import"./x-yzmanGHo.js";import"./createLucideIcon-3e0SK1Ft.js";import"./popover-BoUiI44S.js";import"./overlay-anchored-CE20w1h1.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-D0Ack9VL.js";import"./useRender-cjxyjSJ3.js";import"./TooltipProvider-m1vHXRg0.js";import"./safePolygon-CbTg5juN.js";import"./useFocus-Cg5qDFwP.js";import"./FloatingPortalLite-DghdrfOC.js";import"./usePositioner-kS5a9jJ9.js";import"./DirectionContext-BlAZe7wD.js";import"./PopoverPopup-CkBslgIQ.js";import"./useTriggerFocusGuards-C179kEnH.js";import"./useTriggerSwitchTransition-DguB0DOP.js";import"./useAnchoredPopupScrollLock-DZL5kqMK.js";import"./ToolbarRootContext-X9t0CG-9.js";import"./PreviewCardPopup-DOyTicIH.js";import"./use-group-length-3zXwb3Rv.js";import"./thumbs-up-giGR0sGR.js";import"./ban-Cv0bEiD8.js";import"./index-B8k91cqS.js";import"./Indicator-BeYgWED1.js";import"./Button-DtrcIAoJ.js";import"./loader-circle-BcO4-Sq1.js";import"./index-BQtWxsvZ.js";import"./helpers-RsqpCHcN.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CSD9JKRB.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BisUyO7N.js";import"./scale-CzDLsk11.js";import"./flask-conical-BjAkb0xK.js";import"./square-pen-BzF3E7hr.js";import"./index-CSZxdLFI.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
