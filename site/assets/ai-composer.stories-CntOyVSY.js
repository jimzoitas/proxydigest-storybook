import{j as e,r as s}from"./iframe-3L7_7LHR.js";import{A as S,a as k,b as R}from"./ai-composer-6LhTbhvg.js";import{P as h,a as B,b as E}from"./prompt-input-TgA3dYwT.js";import{D as P,a as D,b as j,e as I}from"./dropdown-menu-C0_jWiQQ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DjCCWDuL.js";import"./loader-circle-BnlduKG-.js";import"./createLucideIcon-CPNlauE0.js";import"./sparkle-BdD815NG.js";import"./plus-DyrQpxiI.js";import"./sparkles-Bjohr-Jh.js";import"./indicator-ttUB1WHj.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BdJjgXau.js";import"./useButton-BYFWDpSg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./useRenderElement-1Ny6Hd-v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./square-DZ_6aImA.js";import"./arrow-up-BmI0hp5V.js";import"./select-CSidAxjO.js";/* empty css                    */import"./chevron-down-BwNs3yZR.js";import"./floating-BNEmHnI0.js";import"./check-bTPhc19-.js";import"./icon-B6OxEwpR.js";import"./SelectSeparator-Dod7Ud0n.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-6oDKkro0.js";import"./reason-parts-D2VQPsGt.js";import"./FloatingRootStore-CzHIYt_p.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./useOnMount-y89t_ybK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Br5CSTVY.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yGlQgNrO.js";import"./with-selector-BYz0uhQ3.js";import"./useTimeout-f6eFu8_n.js";import"./useTransitionStatus-BLBj3FMS.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-EFtJqViH.js";import"./useValueAsRef-ClI5Jyq8.js";import"./useSetFieldFocused-DSeuu2b4.js";import"./useBaseUiId-CihZpSfI.js";import"./getPseudoElementBounds-BqYb13q7.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-t8MA0xVe.js";import"./useOpenInteractionType-iJk4jckL.js";import"./useTypeahead-6erBlKOQ.js";import"./inertValue-Cw-4psnB.js";import"./CompositeList-D3dR2NWp.js";import"./useCompositeListItem-DY3PREaK.js";import"./usePositioner-C6tSFcFh.js";import"./DirectionContext-Co71_NbG.js";import"./useAnchoredPopupScrollLock-BMbTJaFO.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BGfDhCuK.js";import"./composite-DrRmP47D.js";import"./CSPContext-DaFmeR5G.js";import"./text-CvSGs7Zc.js";import"./tooltip-BOFeI7sb.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BoV9AYA5.js";import"./store-D6aVZDpV.js";import"./safePolygon-mMIagJY0.js";import"./useFocus-C_D6XZtJ.js";import"./usePopupHandleStore-b1wJatGi.js";import"./FloatingPortalLite-w8f24ki7.js";import"./useRender-BVWh1EBI.js";import"./paperclip-DwRAuO71.js";import"./book-open-BXq61-91.js";import"./book-CWoYQpAB.js";import"./textarea-BsSxsfwu.js";import"./menu-parts-CwSpphpb.js";import"./chevron-right-C-WLzZ-9.js";import"./circle-DC48JHS-.js";import"./MenuSubmenuTrigger-CoAsLov9.js";import"./useTriggerSwitchTransition-Cfa_oIa0.js";import"./getHighlightReason-CZ_r6peQ.js";import"./Separator-BIzvSO1-.js";import"./input-CeLMLYDp.js";import"./Input-BULdRLnB.js";import"./MenuList-aLyDw0_4.js";import"./CompositeItem-D8qxg5Tp.js";import"./useCompositeItem-DEku3Sff.js";import"./useTriggerFocusGuards-D6b_PmyJ.js";import"./filter-DO1IeJbF.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DIAIqJr8.js";const{expect:o,fn:v,userEvent:r,within:x}=__STORYBOOK_MODULE_TEST__,m={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},At={title:"Design System Package/Patterns/AI Composer Controls",component:S,args:{labels:m,fill:"solid",iconSize:"large",onCancel:v(),onSubmit:v()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},u={},d={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}},b={parameters:{docs:{description:{story:"Pass the localized groupLabel in natural case. The workspace renders it as a muted overline. The standard Home picker keeps its caption."}}},render:function(){const[t,i]=s.useState("formulation");return e.jsx(h,{children:e.jsx(k,{label:"Select an agent",appearance:"ai-workspace",groupLabel:"Agents",value:t,onValueChange:i,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"}]})})}};function H(){const[a,t]=s.useState(""),[i,l]=s.useState("formulation"),[n,p]=s.useState(!1),[c,A]=s.useState(""),w=s.useRef(null);function y(){!a.trim()||n||(p(!0),t(""))}return e.jsxs(h,{value:a,onValueChange:t,onSubmit:y,children:[e.jsx(B,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(E,{children:[e.jsx("input",{ref:w,hidden:!0,type:"file","aria-label":"Upload a file",onChange:C=>A(C.target.files?.[0]?.name??"")}),e.jsxs(P,{children:[e.jsx(D,{render:e.jsx(R,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>w.current?.click(),children:"Upload a file"})})]}),e.jsx(k,{label:"Select an agent",groupLabel:"Agents",value:i,onValueChange:l,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(S,{labels:m,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:y,onCancel:()=>p(!1)})]})]})}const f={render:()=>e.jsx(H,{}),play:async({canvasElement:a})=>{const t=x(a),i=x(a.ownerDocument.body),l=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:m.send});await o(n).toBeDisabled(),await r.type(l,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await r.click(t.getByRole("button",{name:"Attach files"})),await o(await i.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await r.keyboard("{Escape}");const p=t.getByRole("combobox",{name:"Select an agent"});await r.click(p),await r.click(await i.findByRole("option",{name:"Regulatory"})),await o(p).toHaveTextContent("Regulatory"),await o(l).toHaveValue("Draft a recipe"),await r.click(n);const c=await t.findByRole("button",{name:m.stop});await o(l).toHaveValue(""),await r.click(c),await o(t.getByRole("button",{name:m.send})).toBeDisabled()}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{}",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
