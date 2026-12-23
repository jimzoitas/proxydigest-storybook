import{j as e,r as s}from"./iframe--lUCpGgJ.js";import{A as S,a as k,b as R}from"./ai-composer-D5hdX13_.js";import{P as h,a as B,b as E}from"./prompt-input-BzyjKc_J.js";import{D as P,a as D,b as j,e as I}from"./dropdown-menu-CdUG_0a2.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BOyeWldh.js";import"./loader-circle-D4CmQA_B.js";import"./createLucideIcon-C5mvLbmv.js";import"./sparkle-DzfceqWB.js";import"./plus-B-3lRGnl.js";import"./sparkles-C6GMV3H6.js";import"./indicator-DqV4-16O.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-V4mRU_4t.js";import"./useButton-CLntik08.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./useRenderElement-p3KQMu65.js";import"./formatErrorMessage-ChoxhDD1.js";import"./square-BpEzlGcm.js";import"./arrow-up-BxCOeHbl.js";import"./select-V6hUipTI.js";/* empty css                    */import"./chevron-down-DSLFFfBO.js";import"./floating-BNEmHnI0.js";import"./check-DeM7WbxY.js";import"./icon-tE66oBt1.js";import"./SelectSeparator-B2N1_wvd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-bxpIsJMW.js";import"./reason-parts-DcNCdtyY.js";import"./FloatingRootStore-LyiEKf0l.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./useAnimationFrame-DJlJwFVj.js";import"./useOnMount-CKiozzbL.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D7AccLJt.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BtBE2jrx.js";import"./with-selector-DACimwEk.js";import"./useTimeout-BnJoqPgA.js";import"./useTransitionStatus-DUmdn6aK.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CtK9112n.js";import"./useValueAsRef-BSBUC7yl.js";import"./useSetFieldFocused-WlS383F-.js";import"./useBaseUiId-CmvV9zgr.js";import"./getPseudoElementBounds-C56xzjwm.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B9-UOONt.js";import"./useOpenInteractionType-C7ga23Y7.js";import"./useTypeahead-BNdsGf-G.js";import"./inertValue-TlfOUCXb.js";import"./CompositeList-CEWjbYfm.js";import"./useCompositeListItem-CT3YTGHT.js";import"./usePositioner-AN-MOvSR.js";import"./DirectionContext-CKSJ0XQW.js";import"./useAnchoredPopupScrollLock-DLoSyIyZ.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DhlZ8_28.js";import"./composite-DrRmP47D.js";import"./CSPContext-CXM_J4EY.js";import"./text-fLwW8jUf.js";import"./tooltip-CxRvTl3t.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DSWoVgs1.js";import"./store-DdxhJapr.js";import"./safePolygon-DoXoHDdo.js";import"./useFocus-CshBwE5w.js";import"./usePopupHandleStore-B0W7BehM.js";import"./FloatingPortalLite-D-UzxCMj.js";import"./useRender-aRmiq9Wg.js";import"./paperclip-JtSW1vKY.js";import"./book-open-2FLF0-7S.js";import"./book-DHtPjUPF.js";import"./textarea-yLHIvfIa.js";import"./menu-parts-D1p5MdSI.js";import"./chevron-right-DLJ3B69h.js";import"./circle-DNBJ8ZGw.js";import"./MenuSubmenuTrigger-MjW97QpV.js";import"./useTriggerSwitchTransition--I-mR-dS.js";import"./getHighlightReason-CLOCAUlB.js";import"./Separator-CEOJGRLU.js";import"./input-D6m9fEcN.js";import"./Input-Cq3G3ehn.js";import"./MenuList-DtkkDq3m.js";import"./CompositeItem-Td_is5bR.js";import"./useCompositeItem-CgQ7HqzT.js";import"./useTriggerFocusGuards-BUuOI8Jq.js";import"./filter-fBJKCqzT.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DvqqLNTQ.js";const{expect:o,fn:v,userEvent:r,within:x}=__STORYBOOK_MODULE_TEST__,m={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},At={title:"Design System Package/Patterns/AI Composer Controls",component:S,args:{labels:m,fill:"solid",iconSize:"large",onCancel:v(),onSubmit:v()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},u={},d={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}},b={parameters:{docs:{description:{story:"Pass the localized groupLabel in natural case. The workspace renders it as a muted overline. The standard Home picker keeps its caption."}}},render:function(){const[t,i]=s.useState("formulation");return e.jsx(h,{children:e.jsx(k,{label:"Select an agent",appearance:"ai-workspace",groupLabel:"Agents",value:t,onValueChange:i,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"}]})})}};function H(){const[a,t]=s.useState(""),[i,l]=s.useState("formulation"),[n,p]=s.useState(!1),[c,A]=s.useState(""),w=s.useRef(null);function y(){!a.trim()||n||(p(!0),t(""))}return e.jsxs(h,{value:a,onValueChange:t,onSubmit:y,children:[e.jsx(B,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(E,{children:[e.jsx("input",{ref:w,hidden:!0,type:"file","aria-label":"Upload a file",onChange:C=>A(C.target.files?.[0]?.name??"")}),e.jsxs(P,{children:[e.jsx(D,{render:e.jsx(R,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>w.current?.click(),children:"Upload a file"})})]}),e.jsx(k,{label:"Select an agent",groupLabel:"Agents",value:i,onValueChange:l,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(S,{labels:m,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:y,onCancel:()=>p(!1)})]})]})}const f={render:()=>e.jsx(H,{}),play:async({canvasElement:a})=>{const t=x(a),i=x(a.ownerDocument.body),l=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:m.send});await o(n).toBeDisabled(),await r.type(l,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await r.click(t.getByRole("button",{name:"Attach files"})),await o(await i.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await r.keyboard("{Escape}");const p=t.getByRole("combobox",{name:"Select an agent"});await r.click(p),await r.click(await i.findByRole("option",{name:"Regulatory"})),await o(p).toHaveTextContent("Regulatory"),await o(l).toHaveValue("Draft a recipe"),await r.click(n);const c=await t.findByRole("button",{name:m.stop});await o(l).toHaveValue(""),await r.click(c),await o(t.getByRole("button",{name:m.send})).toBeDisabled()}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{}",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Pass the localized groupLabel in natural case. The workspace renders it as a muted overline. The standard Home picker keeps its caption."
      }
    }
  },
  render: function WorkspaceAgentPicker() {
    const [agent, setAgent] = useState("formulation");
    return <PromptInput>
        <AIComposerAgentSelect label="Select an agent" appearance="ai-workspace" groupLabel="Agents" value={agent} onValueChange={setAgent} options={[{
        value: "formulation",
        label: "Formulation"
      }, {
        value: "regulatory",
        label: "Regulatory"
      }]} />
      </PromptInput>;
  }
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...f.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","WorkspaceAgentPicker","HomeControls"];export{g as Generating,f as HomeControls,u as Playground,d as Waiting,b as WorkspaceAgentPicker,Ct as __namedExportsOrder,At as default};
