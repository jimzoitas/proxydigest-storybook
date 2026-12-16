import{j as e,r as m}from"./iframe-FUMz6OG1.js";import{A as v,a as B,b as C}from"./ai-composer-C9LVtY-y.js";import{P as R,a as E,b as k}from"./prompt-input-Cqp90l1s.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BoDo3ym7.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C4MLAymb.js";import"./indicator-CuT3fS5M.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Df_CX3gp.js";import"./useButton-BstOWMYH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./useRenderElement-BjAF7kKr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CAhwvBXE.js";import"./createLucideIcon-DuD5w5Tt.js";import"./square-D6iYWnZ2.js";import"./arrow-up-DveGLOTF.js";import"./select-D4S1bHAG.js";/* empty css                    */import"./chevron-down-H5yctXqP.js";import"./floating-BNEmHnI0.js";import"./check-C2byhCtU.js";import"./icon-Qt2EXjRx.js";import"./SelectSeparator-u-9n2UkQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DYwMDHGw.js";import"./reason-parts-DdtDrN12.js";import"./FloatingRootStore-CIRtJOE6.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./useAnimationFrame-DAbDC2qy.js";import"./useOnMount-DUvEehdB.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DX-rIyff.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-gU0P9MXS.js";import"./with-selector-Cb6pDRVW.js";import"./useTimeout-Bq7S0BSF.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BslP20PA.js";import"./useValueAsRef-C57qdzJ0.js";import"./useSetFieldFocused-CG4P0Zmf.js";import"./useBaseUiId-C6fi_R8g.js";import"./getPseudoElementBounds-LkP7PWDo.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CmzciZTt.js";import"./useOpenInteractionType-CszOAB_Z.js";import"./useTypeahead-DYnRwaj4.js";import"./inertValue-D1kwPKlQ.js";import"./CompositeList-flp5bIzd.js";import"./useCompositeListItem-BLwomapp.js";import"./usePositioner-DhY7l7ph.js";import"./DirectionContext-4ufRm6LT.js";import"./useAnchoredPopupScrollLock-BAuTIphF.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CYHCKeJw.js";import"./composite-DrRmP47D.js";import"./CSPContext-BbvpM1xl.js";import"./sparkles-DRVH9VFp.js";import"./text-BOf6Abgl.js";import"./tooltip-BUFf0zum.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-Do4HHi6x.js";import"./store-DT3L07VD.js";import"./safePolygon-C6rZsu54.js";import"./useFocus-D-7JQO1z.js";import"./usePopupHandleStore-CjSL4uXt.js";import"./FloatingPortalLite-DV4T0m8R.js";import"./useRender-Bdl8YDFg.js";import"./paperclip-BX54OLbD.js";import"./plus-B8hRGNII.js";import"./book-open-BpSQpYF_.js";import"./book-9EhvwTaY.js";import"./textarea-DiXqdluW.js";import"./menu-parts-C7vV0uD-.js";import"./chevron-right-CpCeEl9Q.js";import"./circle-fW_Ze8VP.js";import"./MenuSubmenuTrigger-jhgMcmT3.js";import"./useTriggerSwitchTransition-BhqYIERP.js";import"./getHighlightReason-C_J9g5K2.js";import"./Separator-IhIvOUAC.js";import"./input-CX9jPsIO.js";import"./Input-G_SFSwia.js";import"./MenuList-BPZ4_AE0.js";import"./CompositeItem-D9YXTfMq.js";import"./useCompositeItem-i53XksH0.js";import"./useTriggerFocusGuards-DuaaI8Xp.js";import"./filter-CY687Ilu.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-hCRPCmx0.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
