import{j as e,r as m}from"./iframe-DSnPVfSx.js";import{A as v,a as B,b as C}from"./ai-composer-CY9CT7ea.js";import{P as R,a as E,b as k}from"./prompt-input-RSWWy0iQ.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DK6rLG7q.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CB-ZBNLv.js";import"./indicator-BcOrhtjz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Co5WAuum.js";import"./useButton-4l6fYCz0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B1J1KsVg.js";import"./useRenderElement-CfUyKnMf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B1TWwzTK.js";import"./createLucideIcon-K5xw-vBV.js";import"./square-P1y6iLHt.js";import"./arrow-up-VzklzaMe.js";import"./select-BaeXcXev.js";/* empty css                    */import"./chevron-down-BAU4qxnS.js";import"./floating-BNEmHnI0.js";import"./check-DtHKXZeD.js";import"./icon-BszPJKx2.js";import"./SelectSeparator-BiwG6SBC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-C7KP7Q5y.js";import"./reason-parts-C6ZAbonZ.js";import"./FloatingRootStore-Diftpc_2.js";import"./useOpenChangeComplete-CUdeVdYZ.js";import"./index-BnewqLZZ.js";import"./index-C4LTS2Oy.js";import"./useAnimationFrame-B8sCKFDK.js";import"./useOnMount-BD1KVWtN.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CK69uc7a.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-W6EpYtBJ.js";import"./with-selector-CuRSG7jS.js";import"./useTimeout-jwrGuEg9.js";import"./useTransitionStatus-B7dI_SmZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BtSonlQt.js";import"./useValueAsRef-DxTJ0yI-.js";import"./useSetFieldFocused-DboElUsC.js";import"./useBaseUiId-Cune00ej.js";import"./getPseudoElementBounds-BD6FBRiL.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-TKkqpPbq.js";import"./useOpenInteractionType-C89dP72C.js";import"./useTypeahead-BAQsg0Xd.js";import"./inertValue-B4CLku-J.js";import"./CompositeList-BVYf2leB.js";import"./useCompositeListItem-5p0FazMz.js";import"./usePositioner-De1NcAfQ.js";import"./DirectionContext-DAt24B8w.js";import"./useAnchoredPopupScrollLock-Cx7tKkS1.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-B-DkIgGT.js";import"./composite-DrRmP47D.js";import"./CSPContext-BWUtimOU.js";import"./sparkles-Bg18L70t.js";import"./text-Bgn5oMsx.js";import"./tooltip-B_Rpgjgv.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-0uCf0f8Z.js";import"./store-v-o4khLo.js";import"./safePolygon-DsxamGWP.js";import"./useFocus-Cis9T_9A.js";import"./usePopupHandleStore-D0RyTGR5.js";import"./FloatingPortalLite-DNrvvzxs.js";import"./useRender-C38QX5WF.js";import"./paperclip-D5Ar8yxV.js";import"./plus-D2aT3Dn_.js";import"./book-open-CfOCeVFa.js";import"./book-buTjWjeI.js";import"./textarea-D-qTZYTB.js";import"./menu-parts-4OBtMWLx.js";import"./chevron-right-Rjj_Z1Yu.js";import"./circle-C2RcuJvW.js";import"./MenuSubmenuTrigger-DePnrqp5.js";import"./useTriggerSwitchTransition-CUCq0Lfa.js";import"./getHighlightReason-rn4Ipwt6.js";import"./Separator-BAqKfFWq.js";import"./input-DapvbJIY.js";import"./Input-DUpF9FkS.js";import"./MenuList-BtlqTKw1.js";import"./CompositeItem-DGbkCWMt.js";import"./useCompositeItem-BgDP6O-5.js";import"./useTriggerFocusGuards-CyYg4WDe.js";import"./filter-B3iTNLxH.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-GM36RRq0.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
