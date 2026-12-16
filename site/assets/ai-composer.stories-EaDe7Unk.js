import{j as e,r as m}from"./iframe-BYpAoB9D.js";import{A as v,a as B,b as C}from"./ai-composer-CqT3pNtu.js";import{P as R,a as E,b as k}from"./prompt-input-bO-bBOQR.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-Hi6UQIk7.js";import"./preload-helper-PPVm8Dsz.js";import"./button-H-gECZ5C.js";import"./indicator-DnRND5ql.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DcBo1mpd.js";import"./useButton-CHKdSRLE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./useRenderElement-GpeqIV8F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BQdQ5Qnc.js";import"./createLucideIcon-CMvDxk2H.js";import"./square-CO6AKfD-.js";import"./arrow-up-CLSfh4b8.js";import"./select-Bd1pYc1V.js";/* empty css                    */import"./chevron-down-BXd6jel1.js";import"./floating-BNEmHnI0.js";import"./check-2j4T2NeR.js";import"./icon-O-13XO2N.js";import"./SelectSeparator-ChEpDyBL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Cl7iy1Ry.js";import"./reason-parts-Bh8lrvnU.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./useAnimationFrame-DNqlo5CN.js";import"./useOnMount-D-0M1rid.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-mhlZQ2k5.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./useTimeout-BPuS_Jw8.js";import"./useTransitionStatus-DDpov-BE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-YbCs8Dlr.js";import"./useValueAsRef-DIUZOM9e.js";import"./useSetFieldFocused-BSsp_F6m.js";import"./useBaseUiId-BGvFe0E5.js";import"./getPseudoElementBounds-DQYEgo9s.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BiZbaImI.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./useTypeahead-BN-byAH4.js";import"./inertValue-BaW1TAh7.js";import"./CompositeList-Bdr6PP7m.js";import"./useCompositeListItem-C2AZfixZ.js";import"./usePositioner-BWLEuXhN.js";import"./DirectionContext-Bt79W3cO.js";import"./useAnchoredPopupScrollLock-DRYgCJiO.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-LhSaLax2.js";import"./composite-DrRmP47D.js";import"./CSPContext-CfqKdxHx.js";import"./sparkles-DlRpGzbe.js";import"./text-BrD3_5ay.js";import"./tooltip-C1qKwYsk.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-D24wITvS.js";import"./store-BNlEwhbk.js";import"./safePolygon-De41rPVJ.js";import"./useFocus-CiAX7x6t.js";import"./usePopupHandleStore-DvPPeho2.js";import"./FloatingPortalLite-Dgffz7TE.js";import"./useRender-Dd6tTl_H.js";import"./paperclip-JTyfHirJ.js";import"./plus-D1mj2wsW.js";import"./book-open-D82LK9AY.js";import"./book-BvJt5scb.js";import"./textarea--av6qD0K.js";import"./menu-parts-ugqV9aQv.js";import"./chevron-right-segcm2tQ.js";import"./circle-CikMWoCz.js";import"./MenuSubmenuTrigger-7vEfvMYx.js";import"./useTriggerSwitchTransition-CUk6wegO.js";import"./getHighlightReason-B7vIiZEy.js";import"./Separator-BPLZyr84.js";import"./input-BOTe5zFr.js";import"./Input-Bjljaftq.js";import"./MenuList-BznJjCzn.js";import"./CompositeItem-DhoO7V5i.js";import"./useCompositeItem-BsY1rJms.js";import"./useTriggerFocusGuards-CUPmmxSq.js";import"./filter-CFapl10N.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-EXXGgB-5.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
