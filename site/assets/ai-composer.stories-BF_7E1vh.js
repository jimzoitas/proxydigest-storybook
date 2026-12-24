import{j as e,r as s}from"./iframe-n_ScVHF3.js";import{A as S,a as k,b as R}from"./ai-composer-C6K_dF6h.js";import{P as h,a as B,b as E}from"./prompt-input-BCUg6lZC.js";import{D as P,a as D,b as j,e as I}from"./dropdown-menu-BnKk2PTR.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BmL90dhT.js";import"./loader-circle-BMU5EpOp.js";import"./createLucideIcon-D1HmzuNl.js";import"./sparkle-DKeWIUGp.js";import"./plus-BtdC1ODY.js";import"./sparkles-3MUGiC7M.js";import"./indicator-CCmo7MJ_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DuZvbNUZ.js";import"./useButton-DDFxKfLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BZKGYXe5.js";import"./useRenderElement-C7hcBxpO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./square-DcrRqMS8.js";import"./arrow-up-D6_ipYn_.js";import"./select-BeM8EJIO.js";/* empty css                    */import"./chevron-down-DZxOWalT.js";import"./floating-BNEmHnI0.js";import"./check-CUiC3xyw.js";import"./icon-B-oq9SrA.js";import"./SelectSeparator-C2aWLP9k.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CZZhS3YN.js";import"./reason-parts-CNCo8mYi.js";import"./FloatingRootStore-Cv85cgfB.js";import"./useOpenChangeComplete-D6-gflYs.js";import"./index-DD8GbDvT.js";import"./index-DsqXYM8e.js";import"./useAnimationFrame-D4Nu98MX.js";import"./useOnMount-Cw4jf3FR.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Emwdxf2x.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-De-Ox9GT.js";import"./with-selector-BFSFTC8l.js";import"./useTimeout-BBcPGpJf.js";import"./useTransitionStatus-q_lChy1m.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DzNxQxrt.js";import"./useValueAsRef-HRq-obav.js";import"./useSetFieldFocused-D8bygEfC.js";import"./useBaseUiId-Dpnpus15.js";import"./getPseudoElementBounds-C2eOWTug.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BKYJljo9.js";import"./useOpenInteractionType-Dx8Q7pf6.js";import"./useTypeahead-CX4hE-kk.js";import"./inertValue-BMQK3D6v.js";import"./CompositeList-DdlzO2sn.js";import"./useCompositeListItem-CgFo8bk9.js";import"./usePositioner-BcXTW_Yl.js";import"./DirectionContext-IP5nSCl9.js";import"./useAnchoredPopupScrollLock-BoyVnyAk.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CNFrXcR5.js";import"./composite-DrRmP47D.js";import"./CSPContext-DgWL0R8P.js";import"./text-Bua_IuO4.js";import"./tooltip-BiiAPQON.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-ygT3PXNb.js";import"./store-C-uiUAqD.js";import"./safePolygon-BPzDueYI.js";import"./useFocus-B-_Q8PL8.js";import"./usePopupHandleStore-Dj-ePxuT.js";import"./FloatingPortalLite-CJu7IfXl.js";import"./useRender-BZ3-OvAK.js";import"./paperclip-CBGYhgP2.js";import"./book-open-DsjpdDyV.js";import"./book-WE_u-yad.js";import"./textarea-D4373Zki.js";import"./menu-parts-Dx2GvEaI.js";import"./chevron-right-BoVoiPr0.js";import"./circle-BC4bauHy.js";import"./MenuSubmenuTrigger-BIMkHAad.js";import"./useTriggerSwitchTransition-D8DVCOUO.js";import"./getHighlightReason-C9oDWvy0.js";import"./Separator-Df4QUtER.js";import"./input-BwhQ3Pj_.js";import"./Input-CCW-8SoO.js";import"./MenuList-hNcxUvZ4.js";import"./CompositeItem-Dpgzry6V.js";import"./useCompositeItem-BrIV1K6U.js";import"./useTriggerFocusGuards-qEAvnnB7.js";import"./filter-DET5ss7H.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BhQ-Axhf.js";const{expect:o,fn:v,userEvent:r,within:x}=__STORYBOOK_MODULE_TEST__,m={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},At={title:"Design System Package/Patterns/AI Composer Controls",component:S,args:{labels:m,fill:"solid",iconSize:"large",onCancel:v(),onSubmit:v()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},u={},d={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}},b={parameters:{docs:{description:{story:"Pass the localized groupLabel in natural case. The workspace renders it as a muted overline. The standard Home picker keeps its caption."}}},render:function(){const[t,i]=s.useState("formulation");return e.jsx(h,{children:e.jsx(k,{label:"Select an agent",appearance:"ai-workspace",groupLabel:"Agents",value:t,onValueChange:i,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"}]})})}};function H(){const[a,t]=s.useState(""),[i,l]=s.useState("formulation"),[n,p]=s.useState(!1),[c,A]=s.useState(""),w=s.useRef(null);function y(){!a.trim()||n||(p(!0),t(""))}return e.jsxs(h,{value:a,onValueChange:t,onSubmit:y,children:[e.jsx(B,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(E,{children:[e.jsx("input",{ref:w,hidden:!0,type:"file","aria-label":"Upload a file",onChange:C=>A(C.target.files?.[0]?.name??"")}),e.jsxs(P,{children:[e.jsx(D,{render:e.jsx(R,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>w.current?.click(),children:"Upload a file"})})]}),e.jsx(k,{label:"Select an agent",groupLabel:"Agents",value:i,onValueChange:l,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(S,{labels:m,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:y,onCancel:()=>p(!1)})]})]})}const f={render:()=>e.jsx(H,{}),play:async({canvasElement:a})=>{const t=x(a),i=x(a.ownerDocument.body),l=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:m.send});await o(n).toBeDisabled(),await r.type(l,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await r.click(t.getByRole("button",{name:"Attach files"})),await o(await i.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await r.keyboard("{Escape}");const p=t.getByRole("combobox",{name:"Select an agent"});await r.click(p),await r.click(await i.findByRole("option",{name:"Regulatory"})),await o(p).toHaveTextContent("Regulatory"),await o(l).toHaveValue("Draft a recipe"),await r.click(n);const c=await t.findByRole("button",{name:m.stop});await o(l).toHaveValue(""),await r.click(c),await o(t.getByRole("button",{name:m.send})).toBeDisabled()}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{}",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
