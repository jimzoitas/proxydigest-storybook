import{j as i,r as m}from"./iframe-C9X2rscR.js";import{S as l,F as p}from"./single-choice-filter-BUUuLhEA.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-hUOQPOMa.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-UJwWPucJ.js";import"./createLucideIcon-DcyWcAAE.js";import"./AccordionPanel-C3RHsyCL.js";import"./useControlled-DWVCmhdN.js";import"./useIsoLayoutEffect-BCaNLONu.js";import"./useRenderElement-BF1zfwAb.js";import"./CompositeList-jRvvzMAq.js";import"./useCompositeListItem-DEH9lsgY.js";import"./useBaseUiId-CaaBanrM.js";import"./reason-parts-DMWqSN9D.js";import"./useCollapsiblePanel-BmvzSk43.js";import"./useTransitionStatus-DSUSpoRc.js";import"./useAnimationFrame-ByqeIwlU.js";import"./useOnMount-BiU4gdj1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DYneosaP.js";import"./useValueAsRef-BBHwHjBc.js";import"./useOpenChangeComplete-BVy9QO2z.js";import"./index-rqKAmDQC.js";import"./index-B5BZtPXg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-B4Ehj8gX.js";import"./RadioGroup-C2Bt0rWo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-d9ppbI6g.js";import"./CompositeRoot-uKx-NcmA.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-gMVQnqdx.js";import"./CompositeItem-RRUlfm7Z.js";import"./useCompositeItem-qOUKtKjY.js";import"./FieldItemContext-CUDbnrQc.js";import"./useAriaLabelledBy-DHwkGGm8.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-By-tcXQY.js";import"./radio-group-2MqulfVd.js";/* empty css                 */import"./check-CmngqARK.js";import"./circle-QnuZTX_w.js";import"./RadioIndicator-DJVSM76W.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
