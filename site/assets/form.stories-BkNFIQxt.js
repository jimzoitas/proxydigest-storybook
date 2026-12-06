import{r as s,j as e}from"./iframe-BvKG2hmr.js";import{F as Me,C as _e,u as xe,a as He}from"./index.esm-vgPBTQph.js";import{L as Z}from"./label-BnYeixLP.js";import{c as z}from"./cn-M6QGW1UD.js";import{a as W,u as w}from"./useIsoLayoutEffect-BYK1Xqk2.js";import{b as te,L as Ae,a as ve,D as qe,F as Oe,f as Ce,u as Ge}from"./useLabelableId-DhjpN7pt.js";import{g as be,u as Ue,c as We}from"./RadioGroup-CQ80acE5.js";import{u as $e,a as ye}from"./useRenderElement-D3syHyt7.js";import{u as we}from"./useBaseUiId-CgG5Qfj8.js";import{i as ze,b as Ye}from"./floating-ui.utils.dom-D5l3PkOu.js";import{o as Ke}from"./owner-CvMgaIeV.js";import{g as Je,b as Qe}from"./constants-BV1HYWpt.js";import{u as Xe}from"./FieldItemContext-B064KGND.js";import{u as Ze}from"./useRender-1rHdIjrU.js";import{I as je}from"./input-BOO_JJMb.js";import{S as Ie,a as Fe,b as Se,c as Re,f as $}from"./select-Bgv5kauJ.js";import{T as Ee}from"./textarea-B2048djg.js";import{C as et,h as tt,i as ot,b as rt,a as nt,c as at,f as st}from"./combobox-B_DjgSOr.js";import{C as it}from"./checkbox-0Wkkaa86.js";import{R as lt,a as he}from"./radio-group-DsTKZ6A4.js";import{S as dt}from"./switch-JXi91W03.js";import{S as ct}from"./slider-BWEtD7a6.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./reason-parts-BLsju6ow.js";import"./useButton-DxPmPj24.js";import"./CompositeRoot-DOMo0PIH.js";import"./CompositeList-BIpTzFzs.js";import"./useCompositeListItem-DcxQXzUs.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./DirectionContext-CkVjLvmb.js";import"./CompositeItem-C1S-ryPi.js";import"./useCompositeItem-BINEkyUU.js";import"./useAriaLabelledBy-D63v6hsD.js";import"./serializeValue-B8e3iXO-.js";import"./useOpenChangeComplete-DJT7XDwD.js";import"./index-CTRxjKYD.js";import"./index-DU9oJHbo.js";import"./useAnimationFrame-DlNPZ51J.js";import"./useOnMount-BWrcHFFk.js";import"./useTransitionStatus-D8PXNEVT.js";import"./useControlled-CzSlHXVu.js";import"./useTimeout-Bz8Z_ki0.js";import"./useValueChanged-BZJCMJT2.js";/* empty css                    */import"./Input-uqYMF4FH.js";import"./chevron-down-DnhMIHfC.js";import"./createLucideIcon-7gZeaaV_.js";import"./floating-BNEmHnI0.js";import"./check-CvVjNfhs.js";import"./SelectSeparator-DKBLtY6D.js";import"./ListboxSeparator-cz5NO0Or.js";import"./FloatingRootStore-aY10jeDd.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BJA3loKW.js";import"./index-DroXvWRG.js";import"./with-selector-huFJEmNf.js";import"./element-BwB3TpQJ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Cr94Wo-c.js";import"./getPseudoElementBounds-DLPIJ6WC.js";import"./useOpenInteractionType-Cafj4Fjr.js";import"./useTypeahead-CutLY1e0.js";import"./inertValue-B6Fdz9wQ.js";import"./usePositioner-BaKkcufY.js";import"./useAnchoredPopupScrollLock-CF9dSKpk.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-ElhZfvuU.js";import"./CSPContext-CYUdvA-k.js";import"./search-CijrY_0E.js";import"./getHighlightReason-NLy90ObW.js";import"./filter-3nicclcU.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CuhjY1cC.js";import"./minus-BYkaHGr9.js";import"./CheckboxIndicator-DI7W86r0.js";import"./circle-CTQLE0a3.js";import"./SwitchThumb-Di5ak2n3.js";import"./SliderIndicator-W-jUdYYH.js";import"./valueToPercent-BBYIR6De.js";function mt(r,o){const n=we(r);return W(()=>(o(n),()=>{o(t=>t===n?void 0:t)}),[n,o]),n}function ut(r={}){const{id:o,fallbackControlId:n,native:t=!1,setLabelId:i,focusControl:m}=r,{controlId:g,setLabelId:b}=te(),f=w(c=>{b(c),i?.(c)}),p=mt(o,f),l=g??n;function h(c){if(m){m(c,l);return}if(!l)return;const u=pt(c.currentTarget,l);ze(u)&&ft(u)}function d(c){const u=Je(c.nativeEvent);Qe(u,"button,input,select,textarea")||(!c.defaultPrevented&&c.detail>1&&c.preventDefault(),!t&&h(c))}return t?{id:p,htmlFor:l,onMouseDown:d}:{id:p,onClick:d,onPointerDown(c){c.preventDefault()}}}function pt(r,o){let n=r.getRootNode();for(;Ye(n);){const t=n.getElementById(o);if(t)return t;n=n.host.getRootNode()}return Ke(r).getElementById(o)}function ft(r){r.focus({focusVisible:!0})}const bt=function(o){const n=we(),[t,i]=s.useState(n),[m,g]=s.useState(),[b,f]=s.useState([]),p=t===void 0?n:t,l=$e(()=>new Map),{messageIds:h}=te(),d=w((C,F)=>{const j=l.current;F===void 0?j.delete(C):j.set(C,F),i(E=>{if(j.size===0)return E;let N;for(const a of j.values()){if(a===E)return E;N===void 0&&(N=a)}return N})}),c=w(()=>{l.current.size===0&&i(n)}),u=s.useCallback(C=>{const F=C["aria-describedby"]?C["aria-describedby"].split(" "):[];return F.push(...h,...b),{...C,"aria-describedby":Array.from(new Set(F)).join(" ")||void 0}},[h,b]),y=s.useMemo(()=>({controlId:p,registerControlId:d,resetControlId:c,labelId:m,setLabelId:g,messageIds:b,setMessageIds:f,getDescriptionProps:u}),[p,d,c,m,g,b,f,u]);return e.jsx(Ae.Provider,{value:y,children:o.children})};function ht(r){const{change:o,commit:n,invalid:t,markedDirtyRef:i,name:m,setRegisteredFieldName:g,registeredFieldIdRef:b,setValidityData:f,validityData:p}=r,{formRef:l}=ve(),h=s.useRef(null),d=s.useRef(null),c=s.useRef(!1),u=w(()=>{const a=d.current;if(a)return a.getValue?a.getValue():a.value});function y(a){return a.value===void 0?u():a.value}const C=w(()=>{const a=d.current;if(i.current=!0,!a){n(p.value);return}n(y(a))});function F(){const a=d.current;!a||!a.id||l.current.fields.set(a.id,{getValue:u,name:m??a.name,controlRef:a.controlRef,validityData:be(p,t),validate:C})}function j(a=d.current?.id){a&&l.current.fields.delete(a)}function E(a){if(c.current)return;c.current=!0;const x=y(a);f(I=>I.initialValue===x?I:{...I,initialValue:x})}W(()=>{const a=d.current;!a||!a.id||(g(m?void 0:a.name),l.current.fields.set(a.id,{getValue:u,name:m??a.name,controlRef:a.controlRef,validityData:be(p,t),validate:C}))},[l,u,t,m,g,C,p]),W(()=>{const a=l.current.fields;return()=>{const x=d.current?.id;x&&a.delete(x)}},[l]);const N=w((a,x)=>{if(!x){h.current===a&&(h.current=null,o(void 0,!0),j(),d.current=null,g(void 0),b.current=void 0);return}const I=d.current?.id,P=h.current;P&&P!==a&&o(void 0,!0),h.current=a,d.current=x,m||g(x.name),b.current=x.id,I&&I!==x.id&&j(I),E(x),F()});return[C,N]}const gt=s.forwardRef(function(o,n){const{errors:t,validationMode:i,submitCountRef:m}=ve(),{render:g,className:b,validate:f,validationDebounceTime:p=0,validationMode:l=i,name:h,disabled:d=!1,invalid:c,dirty:u,touched:y,actionsRef:C,style:F,...j}=o,E=Ue(!0)?.disabled,N=w(f||(()=>null)),a=E||d,[x,I]=s.useState(!1),[P,De]=s.useState(!1),[ne,ae]=s.useState(!1),[se,ie]=s.useState(!1),ke=s.useRef(void 0),K=u??P,le=y??x,M=s.useRef(K),de=s.useRef(void 0),[Te,Ve]=s.useState(),k=h??Te;W(()=>{u!==void 0&&(M.current=u)},[u]);const ce=w(A=>{u===void 0&&(A&&(M.current=!0),De(A))}),me=w(A=>{y===void 0&&I(A)}),J=w(()=>l==="onChange"||l==="onSubmit"&&m.current>0),Q=k&&Object.hasOwn(t,k)?t[k]:null,Le=!!(Array.isArray(Q)?Q.length:Q),T=c===!0||Le,[V,X]=s.useState({state:qe,error:"",errors:[],value:null,initialValue:null}),ue=!T&&(a?null:V.state.valid),_=s.useMemo(()=>({disabled:a,touched:le,dirty:K,valid:ue,filled:ne,focused:se}),[a,le,K,ue,ne,se]),H=We({setValidityData:X,validate:N,validityData:V,validationDebounceTime:p,invalid:T,markedDirtyRef:M,state:_,shouldValidateOnChange:J,validationMode:l,registeredFieldIdRef:de}),[pe,fe]=ht({change:H.change,commit:H.commit,invalid:T,markedDirtyRef:M,name:h,setRegisteredFieldName:Ve,registeredFieldIdRef:de,setValidityData:X,validityData:V});s.useImperativeHandle(C,()=>({validate:pe}),[pe]);const Be=s.useMemo(()=>({invalid:T,name:k,validityData:V,setValidityData:X,disabled:a,setTouched:me,setDirty:ce,setFilled:ae,setFocused:ie,focusOwnerRef:ke,validationMode:l,shouldValidateOnChange:J,state:_,registerFieldControl:fe,validation:H}),[T,k,V,a,me,ce,ae,ie,l,J,_,fe,H]),Pe=ye("div",o,{ref:n,state:_,props:j,stateAttributesMapping:Ce});return e.jsx(Oe.Provider,{value:Be,children:Pe})}),xt=s.forwardRef(function(o,n){return e.jsx(bt,{children:e.jsx(gt,{...o,ref:n})})}),vt=s.forwardRef(function(o,n){const{render:t,className:i,style:m,id:g,nativeLabel:b=!0,...f}=o,p=Ge(!1),l=Xe(),{labelId:h}=te(),d={...p.state,disabled:p.disabled||l.disabled},c=s.useRef(null),u=ut({id:h??g,native:b});return ye("label",o,{ref:[n,c],state:d,props:[u,f],stateAttributesMapping:Ce})}),oe=s.createContext(void 0),re=s.createContext(void 0),Ct=Me;function S(r){return e.jsx(oe.Provider,{value:{name:r.name},children:e.jsx(_e,{...r})})}function yt(){const r=s.useContext(oe),o=xe();if(!(!r||!o))return o.getFieldState(r.name,o.formState).error}function Y(){const r=s.useContext(oe),o=s.useContext(re),{getFieldState:n,formState:t}=xe();if(!r?.name)throw new Error("useFormField should be used within <FormField>");const i=o?.id??r.name;return{id:i,name:r.name,formItemId:`${i}-form-item`,formDescriptionId:`${i}-form-item-description`,formMessageId:`${i}-form-item-message`,...n(r.name,t)}}function D({className:r,...o}){const n=s.useId(),t=yt();return e.jsx(re.Provider,{value:{id:n},children:e.jsx(xt,{className:z("pf-form-item",r),invalid:!!t,...o})})}function R({className:r,...o}){const{error:n,formItemId:t}=Y(),i=s.useContext(re)!==void 0,m=z("pf-label pf-form-label",r);return i?e.jsx(vt,{className:m,htmlFor:t,...o}):e.jsx(Z,{className:m,"data-invalid":n?"":void 0,htmlFor:t,...o})}function L({children:r}){const{error:o,formItemId:n,formDescriptionId:t,formMessageId:i}=Y();return Ze({render:r,props:{id:n,"aria-describedby":o?`${t} ${i}`:t,"aria-invalid":!!o}})}function U({className:r,...o}){const{formDescriptionId:n}=Y();return e.jsx("p",{id:n,className:z("pf-form-description",r),...o})}function ee({className:r,children:o,...n}){const{error:t,formMessageId:i}=Y(),m=t?String(t.message):o;return m?e.jsx("p",{id:i,className:z("pf-form-message",r),...n,children:m}):null}S.__docgenInfo={description:"Connects one React Hook Form field to the controls rendered inside it.",methods:[],displayName:"FormField"};D.__docgenInfo={description:"Groups a label, its control, a description and an error message.",methods:[],displayName:"FormItem",props:{className:{required:!1,tsType:{name:"string"},description:""}}};R.__docgenInfo={description:"The label of a form item. It points at the item's control by id.\nInside a FormItem it is a Base UI Field.Label, which also names Base UI controls whose\n`id` lands on a hidden input (Checkbox, Switch). Outside one it is a plain Label.",methods:[],displayName:"FormLabel",props:{className:{required:!1,tsType:{name:"string"},description:""}}};U.__docgenInfo={description:"Helper text under a control.",methods:[],displayName:"FormDescription"};ee.__docgenInfo={description:"The field's error message, or its children. Renders nothing when there is neither.",methods:[],displayName:"FormMessage"};const{expect:v,userEvent:B,waitFor:ge,within:wt}=__STORYBOOK_MODULE_TEST__,er={title:"Design System Package/Form"};function Ne({withErrors:r}){const o=He({defaultValues:{name:"",language:"English",notes:"",terms:!1,plan:"free",alerts:!0,volume:40}}),{setError:n}=o;return s.useEffect(()=>{r&&(n("name",{message:"Name is required"}),n("terms",{message:"Accept the terms to continue"}))},[r,n]),e.jsx(Ct,{...o,children:e.jsxs("form",{className:"pf-form-story",children:[e.jsx(S,{name:"name",render:({field:t})=>e.jsxs(D,{children:[e.jsx(R,{children:"Name"}),e.jsx(L,{children:e.jsx(je,{...t})}),e.jsx(U,{children:"Shown on your profile"}),e.jsx(ee,{})]})}),e.jsx(S,{name:"language",render:({field:t})=>e.jsxs(D,{children:[e.jsx(R,{children:"Language"}),e.jsxs(Ie,{name:t.name,value:t.value,onValueChange:t.onChange,children:[e.jsx(L,{children:e.jsx(Fe,{ref:t.ref,onBlur:t.onBlur,children:e.jsx(Se,{})})}),e.jsxs(Re,{children:[e.jsx($,{value:"English",children:"English"}),e.jsx($,{value:"Greek",children:"Greek"})]})]}),e.jsx(U,{children:"Preferred display language"})]})}),e.jsx(S,{name:"notes",render:({field:t})=>e.jsxs(D,{children:[e.jsx(R,{children:"Notes"}),e.jsx(L,{children:e.jsx(Ee,{...t})}),e.jsx(U,{children:"Anything we should know"})]})}),e.jsx(S,{name:"terms",render:({field:t})=>e.jsxs(D,{children:[e.jsxs("div",{className:"pf-form-story-row",children:[e.jsx(L,{children:e.jsx(it,{checked:t.value,onCheckedChange:t.onChange})}),e.jsx(R,{children:"Accept the terms"})]}),e.jsx(ee,{})]})}),e.jsx(S,{name:"plan",render:({field:t})=>e.jsxs("div",{className:"pf-form-item",children:[e.jsx(R,{id:"story-plan-label",children:"Plan"}),e.jsxs(lt,{"aria-labelledby":"story-plan-label",value:t.value,onValueChange:t.onChange,children:[e.jsxs(Z,{className:"pf-form-story-row",children:[e.jsx(he,{value:"free"})," Free"]}),e.jsxs(Z,{className:"pf-form-story-row",children:[e.jsx(he,{value:"team"})," Team"]})]})]})}),e.jsx(S,{name:"alerts",render:({field:t})=>e.jsx(D,{children:e.jsxs("div",{className:"pf-form-story-row",children:[e.jsx(L,{children:e.jsx(dt,{checked:t.value,onCheckedChange:t.onChange})}),e.jsx(R,{children:"Email alerts"})]})})}),e.jsx(S,{name:"volume",render:({field:t})=>e.jsxs(D,{children:[e.jsx(R,{children:"Volume"}),e.jsx(ct,{thumbLabels:["Volume"],value:t.value,onValueChange:t.onChange})]})})]})})}const q={parameters:{docs:{description:{story:"Hover over Name, Notes or the language selector to see the stronger neutral border. Click or Tab into a field to see its blue focus border. Switch color schemes to compare both palettes."}}},render:()=>e.jsx(Ne,{withErrors:!1})},O={render:()=>e.jsx(Ne,{withErrors:!0})},G={args:{disabled:!1},argTypes:{disabled:{control:"boolean"}},parameters:{docs:{description:{story:"Compare the borders at rest, on hover and during focus in both themes. Select and Combobox keep the active edge while their popups are open."}}},render:({disabled:r})=>e.jsxs("div",{className:"pf-form-story",children:[e.jsxs("div",{className:"pf-form-story-row",children:[e.jsx(je,{"aria-label":"Name",placeholder:"Name",disabled:r}),e.jsxs(Ie,{disabled:r,children:[e.jsx(Fe,{"aria-label":"Category",children:e.jsx(Se,{placeholder:"Category"})}),e.jsxs(Re,{children:[e.jsx($,{value:"Dairy",children:"Dairy"}),e.jsx($,{value:"Grains",children:"Grains"})]})]})]}),e.jsxs("div",{className:"pf-form-story-row",children:[e.jsx(Ee,{"aria-label":"Notes",placeholder:"Notes",size:"medium",disabled:r}),e.jsxs(et,{items:["Milk","Oats"],disabled:r,children:[e.jsx(tt,{"aria-label":"Ingredient",children:e.jsx(ot,{placeholder:"Ingredient"})}),e.jsxs(rt,{children:[e.jsx(nt,{"aria-label":"Search ingredients",placeholder:"Search"}),e.jsx(at,{children:o=>e.jsx(st,{value:o,children:o},o)})]})]})]})]}),play:async({canvasElement:r,args:o})=>{const n=wt(r),t=n.getByRole("textbox",{name:"Name"}),i=n.getByRole("textbox",{name:"Notes"}),m=n.getByRole("combobox",{name:"Category"}),g=n.getByRole("combobox",{name:"Ingredient"});if(o.disabled){await v(t).toBeDisabled(),await v(i).toBeDisabled(),await v(m).toBeDisabled(),await v(g).toBeDisabled();return}const b=t.getClientRects().length>0,f=d=>{const{borderColor:c,borderWidth:u,boxShadow:y}=getComputedStyle(d);return{borderColor:c,borderWidth:u,boxShadow:y}},p=f(t);b&&(await v(f(i)).toEqual(p),await v(f(m)).toEqual(p),await v(f(g)).toEqual(p)),await B.click(t),await v(t).toHaveFocus();const l=f(t);b&&await v(l.borderColor).not.toBe(p.borderColor),await B.click(i),await v(i).toHaveFocus(),b&&await v(f(i)).toEqual(l);const h=async d=>{await B.click(d),await ge(()=>v(d).toHaveAttribute("aria-expanded","true")),b&&await v(f(d)).toEqual(l),await B.keyboard("{Escape}"),await ge(()=>v(d).toHaveAttribute("aria-expanded","false"))};await h(m),await h(g),await B.click(r)}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Hover over Name, Notes or the language selector to see the stronger neutral border. Click or Tab into a field to see its blue focus border. Switch color schemes to compare both palettes."
      }
    }
  },
  render: () => <StoryForm withErrors={false} />
}`,...q.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <StoryForm withErrors />
}`,...O.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false
  },
  argTypes: {
    disabled: {
      control: "boolean"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "Compare the borders at rest, on hover and during focus in both themes. Select and Combobox keep the active edge while their popups are open."
      }
    }
  },
  render: ({
    disabled
  }) => <div className="pf-form-story">
      <div className="pf-form-story-row">
        <Input aria-label="Name" placeholder="Name" disabled={disabled} />
        <Select disabled={disabled}>
          <SelectTrigger aria-label="Category">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Dairy">Dairy</SelectItem>
            <SelectItem value="Grains">Grains</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="pf-form-story-row">
        <Textarea aria-label="Notes" placeholder="Notes" size="medium" disabled={disabled} />
        <Combobox items={["Milk", "Oats"]} disabled={disabled}>
          <ComboboxTrigger aria-label="Ingredient">
            <ComboboxValue placeholder="Ingredient" />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput aria-label="Search ingredients" placeholder="Search" />
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", {
      name: "Name"
    });
    const notes = canvas.getByRole("textbox", {
      name: "Notes"
    });
    const category = canvas.getByRole("combobox", {
      name: "Category"
    });
    const ingredient = canvas.getByRole("combobox", {
      name: "Ingredient"
    });
    if (args.disabled) {
      await expect(input).toBeDisabled();
      await expect(notes).toBeDisabled();
      await expect(category).toBeDisabled();
      await expect(ingredient).toBeDisabled();
      return;
    }

    // The portable runner has no CSS. Canvas also checks the painted field edges.
    const painted = input.getClientRects().length > 0;
    const edge = (field: HTMLElement) => {
      const {
        borderColor,
        borderWidth,
        boxShadow
      } = getComputedStyle(field);
      return {
        borderColor,
        borderWidth,
        boxShadow
      };
    };
    const resting = edge(input);
    if (painted) {
      await expect(edge(notes)).toEqual(resting);
      await expect(edge(category)).toEqual(resting);
      await expect(edge(ingredient)).toEqual(resting);
    }
    await userEvent.click(input);
    await expect(input).toHaveFocus();
    const active = edge(input);
    if (painted) await expect(active.borderColor).not.toBe(resting.borderColor);
    await userEvent.click(notes);
    await expect(notes).toHaveFocus();
    if (painted) await expect(edge(notes)).toEqual(active);
    const checkPopup = async (trigger: HTMLElement) => {
      await userEvent.click(trigger);
      await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
      if (painted) await expect(edge(trigger)).toEqual(active);
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
    };
    await checkPopup(category);
    await checkPopup(ingredient);
    // Leave the comparison at rest after the popup returns focus.
    await userEvent.click(canvasElement);
  }
}`,...G.parameters?.docs?.source}}};const tr=["Playground","WithErrors","FieldBorders"];export{G as FieldBorders,q as Playground,O as WithErrors,tr as __namedExportsOrder,er as default};
