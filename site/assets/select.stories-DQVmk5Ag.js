import{j as e,r as G}from"./iframe-C9X2rscR.js";import{S as y,a as P,b as k,c as C,e as I,f as A,d as i,g as F,h as W}from"./select-CSMYFyG4.js";import{i as _}from"./input-sizes-Ca1GUdUz.js";import{P as R,b as N,a as q}from"./popover-DI0D1qR7.js";import{I as H}from"./icon-DMQNK9qL.js";import{C as U}from"./chevron-down-UJwWPucJ.js";import{B as M}from"./button-DQTiNWeJ.js";import{S as $}from"./sparkles-Ul50C90g.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./floating-BNEmHnI0.js";import"./check-CmngqARK.js";import"./createLucideIcon-DcyWcAAE.js";import"./SelectSeparator-BvNr15Ug.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-BF1zfwAb.js";import"./ListboxSeparator-Dmy8ghQ5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-DMWqSN9D.js";import"./useIsoLayoutEffect-BCaNLONu.js";import"./FloatingRootStore-QpSR1wqQ.js";import"./useOpenChangeComplete-BVy9QO2z.js";import"./index-rqKAmDQC.js";import"./index-B5BZtPXg.js";import"./useAnimationFrame-ByqeIwlU.js";import"./useOnMount-BiU4gdj1.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Ds1B4rqE.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C3QiaH1K.js";import"./with-selector-B8Dkk0Cf.js";import"./useTimeout-DYneosaP.js";import"./useTransitionStatus-DSUSpoRc.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DWVCmhdN.js";import"./useValueAsRef-BBHwHjBc.js";import"./useSetFieldFocused-d9ppbI6g.js";import"./useBaseUiId-CaaBanrM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./getPseudoElementBounds-PM6CGdBG.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-By-tcXQY.js";import"./useOpenInteractionType-C3Au6N_Y.js";import"./useTypeahead-DW3dtWk2.js";import"./useButton-B4Ehj8gX.js";import"./inertValue-CFa0BrIc.js";import"./CompositeList-jRvvzMAq.js";import"./useCompositeListItem-DEH9lsgY.js";import"./usePositioner-D3dCigVI.js";import"./DirectionContext-gMVQnqdx.js";import"./useAnchoredPopupScrollLock-BSOrfz2L.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CdxidW3-.js";import"./composite-DrRmP47D.js";import"./CSPContext-CBpDyGam.js";import"./PopoverPopup-zNh1yKgh.js";import"./store-DrBbQ5oQ.js";import"./useTriggerFocusGuards-Dq20G9l7.js";import"./safePolygon-ByWRx4ub.js";import"./usePopupHandleStore-BpCHfbCx.js";import"./useTriggerSwitchTransition-BtrriDPy.js";import"./loader-circle-DahMtjSj.js";import"./sparkle-3Vt41IHK.js";import"./plus-DuIFiJBr.js";import"./indicator-D9ksy_cW.js";import"./Button-25jaFS2X.js";const{expect:j,waitFor:J,within:K}=__STORYBOOK_MODULE_TEST__,z=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],Y=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,o)=>({value:`ingredient-${o+1}`,label:`Ingredient ${o+1}`}))];function O({size:r,inset:o,itemSize:s,label:n="Ingredient",appearance:a,disabled:t,invalid:x,placeholder:E,defaultOpen:B,options:w,withDescriptions:V=!1,nearBottom:D=!1}){const L=a==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame","data-near-bottom":D||void 0,children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(y,{items:w,disabled:t,defaultOpen:B,defaultValue:null,children:[e.jsx(P,{"aria-label":n,size:r,inset:o,appearance:a,leadingIcon:L?e.jsx($,{}):void 0,showIndicator:!L,"aria-invalid":x||void 0,children:e.jsx(k,{placeholder:E})}),e.jsx(C,{children:w.map(p=>e.jsx(i,{size:s,value:p.value,description:V?p.description:void 0,children:p.label},p.value))})]})})})}const gr={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",inset:"default",itemSize:"default",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:z},argTypes:{size:{control:"inline-radio",options:_},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},inset:{control:"inline-radio",options:["default","compact"],if:{arg:"appearance",eq:"default"}},itemSize:{control:"inline-radio",options:["default","xsmall"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(O,{...r})},c={},m={args:{size:"small",inset:"compact",itemSize:"xsmall",label:"Unit",placeholder:"Pick a unit",options:[{value:"g",label:"g"},{value:"kg",label:"kg"}]}},d={args:{defaultOpen:!0}},u={args:{appearance:"ai",size:"small",placeholder:"Agent"}},g={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},h={args:{defaultOpen:!0},render:r=>e.jsx(O,{...r,withDescriptions:!0})};function T(r){return async({canvasElement:o})=>{const s=o.ownerDocument,a=(await K(s.body).findByRole("listbox")).closest(".pf-select-popup");if(!a)throw new Error("Missing Select popup");if(!s.documentElement.clientHeight)return;await J(()=>j(a).toHaveAttribute("data-side",r)),await Promise.all(a.getAnimations().map(x=>x.finished));const t=a.getBoundingClientRect();await j(Math.round(t.top)).toBeGreaterThanOrEqual(0),await j(Math.round(t.bottom)).toBeLessThanOrEqual(s.documentElement.clientHeight)}}const l={args:{defaultOpen:!0,options:Y,placeholder:"Pick one"},play:T("bottom")},S={args:l.args,render:r=>e.jsx(O,{...r,nearBottom:!0}),play:T("top")},f={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(y,{defaultOpen:!0,defaultValue:"apple",items:z,children:[e.jsx(P,{"aria-label":"Ingredient",size:r,children:e.jsx(k,{})}),e.jsxs(C,{children:[e.jsxs(I,{children:[e.jsx(A,{children:"Fruit"}),e.jsx(i,{value:"apple",children:"Apple"}),e.jsx(i,{value:"pear",children:"Pear"})]}),e.jsx(F,{}),e.jsxs(I,{children:[e.jsx(A,{children:"Berries"}),e.jsx(i,{value:"cherry",children:"Cherry"}),e.jsx(i,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})},v={render:function(){const[o,s]=G.useState(!1),[n,a]=G.useState("Viewer");return e.jsxs(R,{open:o,onOpenChange:s,children:[e.jsxs(N,{render:e.jsx(W,{"aria-label":`Role: ${n}`}),children:[e.jsx("span",{children:n}),e.jsx(H,{size:"small",tone:"muted",children:e.jsx(U,{})})]}),e.jsx(q,{"aria-label":"Choose a role",layout:"picker",align:"start",children:["Viewer","Editor"].map(t=>e.jsx(M,{emphasis:"ghost",fullWidth:!0,align:"start","aria-pressed":t===n,onClick:()=>{a(t),s(!1)},children:t},t))})]})}},b={parameters:{docs:{description:{story:"Compact caps the popup at the input group’s compact measure and respects the available space above or below the trigger."}}},render:()=>e.jsxs(y,{defaultOpen:!0,children:[e.jsx(P,{"aria-label":"Physical state",children:e.jsx(k,{placeholder:"Choose a state"})}),e.jsx(C,{maxHeight:"compact",children:["Liquid","Paste","Powder","Granules","Flakes","Gel","Foam","Solid","Other"].map(r=>e.jsx(i,{value:r,children:r},r))})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: "small",
    inset: "compact",
    itemSize: "xsmall",
    label: "Unit",
    placeholder: "Pick a unit",
    options: [{
      value: "g",
      label: "g"
    }, {
      value: "kg",
      label: "kg"
    }]
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...h.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  },
  play: checkLongList("bottom")
}`,...l.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: LongList.args,
  render: args => <ExampleSelect {...args} nearBottom />,
  play: checkLongList("top")
}`,...S.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-select-story-frame">
      <div className="pf-select-story-field">
        <Select defaultOpen defaultValue="apple" items={fruits}>
          <SelectTrigger aria-label="Ingredient" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Fruit</SelectGroupLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Berries</SelectGroupLabel>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape" disabled>
                Grape
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function RolePicker() {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("Viewer");
    return <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<SelectionFieldTrigger aria-label={\`Role: \${value}\`} />}>
          <span>{value}</span>
          <Icon size="small" tone="muted">
            <ChevronDown />
          </Icon>
        </PopoverTrigger>
        <PopoverContent aria-label="Choose a role" layout="picker" align="start">
          {["Viewer", "Editor"].map(role => <Button key={role} emphasis="ghost" fullWidth align="start" aria-pressed={role === value} onClick={() => {
          setValue(role);
          setOpen(false);
        }}>
              {role}
            </Button>)}
        </PopoverContent>
      </Popover>;
  }
}`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Compact caps the popup at the input group’s compact measure and respects the available space above or below the trigger."
      }
    }
  },
  render: () => <Select defaultOpen>
      <SelectTrigger aria-label="Physical state">
        <SelectValue placeholder="Choose a state" />
      </SelectTrigger>
      <SelectContent maxHeight="compact">
        {["Liquid", "Paste", "Powder", "Granules", "Flakes", "Gel", "Foam", "Solid", "Other"].map(state => <SelectItem key={state} value={state}>
            {state}
          </SelectItem>)}
      </SelectContent>
    </Select>
}`,...b.parameters?.docs?.source}}};const hr=["Playground","CompactUnits","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","LongListAbove","WithGroups","CustomPicker","CompactPopup"];export{u as AiAppearance,g as AiWorkspaceAppearance,b as CompactPopup,m as CompactUnits,v as CustomPicker,l as LongList,S as LongListAbove,d as Open,c as Playground,h as WithDescription,f as WithGroups,hr as __namedExportsOrder,gr as default};
