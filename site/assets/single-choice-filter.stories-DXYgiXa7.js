import{j as i,r as m}from"./iframe-BHTM7ICb.js";import{S as l,F as p}from"./single-choice-filter-Rh3dowu2.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-nL7tH9LR.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-C7VR9GVJ.js";import"./createLucideIcon-Dyjsqi2X.js";import"./AccordionPanel-CPvLzjji.js";import"./useControlled-dj2KPXxi.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./useRenderElement-DAc_evNv.js";import"./CompositeList-COyUQlrE.js";import"./useCompositeListItem-D0Rckanr.js";import"./useBaseUiId-DWTfcxuz.js";import"./reason-parts-rs4Ho6Q4.js";import"./useCollapsiblePanel-rAZW9A5u.js";import"./useTransitionStatus-gFK3WbZy.js";import"./useAnimationFrame-BWFXTg9O.js";import"./useOnMount-D8dnaa7J.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DTNTl38g.js";import"./useValueAsRef-CRQZ4rPz.js";import"./useOpenChangeComplete-BakFGN74.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DE3X1SSh.js";import"./RadioIndicator-DmakEZsL.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-Brz82FsG.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-Byd0PSVg.js";import"./useLabelableId-Ca7bOvqa.js";import"./useValueChanged-BumPvHZR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BAoYv-GH.js";import"./useCompositeItem-DcFfIAhm.js";import"./FieldItemContext-3uC63dnz.js";import"./useAriaLabelledBy-Bi-sWbqr.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-BDQCHjVu.js";/* empty css                 */import"./check-L2wSXasQ.js";import"./circle-sWoRAExo.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
